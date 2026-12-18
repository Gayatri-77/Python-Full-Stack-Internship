
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000/api/students/";

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch students from Django API
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load student records.");
      }

      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError("Could not connect to the server. Please check the backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Clear the form
  const resetForm = () => {
    setName("");
    setEmail("");
    setCourse("");
    setEditId(null);
    setMessage("");
    setError("");
  };

  // Add or update student
  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!name.trim() || !email.trim() || !course.trim()) {
      setError("Please fill in all the fields.");
      return;
    }

    const studentData = {
      name: name.trim(),
      email: email.trim(),
      course: course.trim(),
    };

    const url = editId ? `${API_URL}${editId}/` : API_URL;
    const method = editId ? "PUT" : "POST";

    try {
      setSaving(true);

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(studentData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const firstError = Object.values(data).flat()[0];
        throw new Error(
          firstError || "Something went wrong. Please try again."
        );
      }

      setMessage(
        editId
          ? "Student details updated successfully."
          : "Student registered successfully."
      );

      resetForm();
      await fetchStudents();
    } catch (err) {
      setError(err.message || "Unable to save student details.");
    } finally {
      setSaving(false);
    }
  };

  // Load student details into the form
  const handleEdit = (student) => {
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setEditId(student.id);
    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    setMessage("");
    setError("");

    try {
      const response = await fetch(`${API_URL}${id}/`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete student.");
      }

      if (editId === id) {
        resetForm();
      }

      setMessage("Student deleted successfully.");
      await fetchStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  // Search students
  const filteredStudents = students.filter((student) => {
    const searchText = search.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchText) ||
      student.email.toLowerCase().includes(searchText) ||
      student.course.toLowerCase().includes(searchText)
    );
  });

  // Calculate dashboard information
  const totalCourses = new Set(
    students.map((student) => student.course.toLowerCase())
  ).size;

  return (
    <div className="app">

      {/* Navigation */}
      <header className="navbar">
        <div className="nav-container">
          <a href="#overview" className="brand">
            <span className="brand-icon">S</span>
            <span>Student<span className="brand-light">Hub</span></span>
          </a>

          <nav className="nav-links">
            <a href="#overview" className="nav-link active">
              Overview
            </a>
            <a href="#students" className="nav-link">
              Students
            </a>
          </nav>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div className="admin-info">
              <strong>Administrator</strong>
              <span>College Portal</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="page-content">

        {/* Page Heading */}
        <section className="page-heading" id="overview">
          <div>
            <p className="page-eyebrow">COLLEGE ADMINISTRATION</p>
            <h1>Student Management</h1>
            <p className="page-description">
              Manage student information and academic records.
            </p>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-icon blue">♙</span>
              <span className="stat-label">STUDENTS</span>
            </div>
            <h2>{students.length}</h2>
            <p>Total registered students</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-icon purple">▤</span>
              <span className="stat-label">COURSES</span>
            </div>
            <h2>{totalCourses}</h2>
            <p>Unique courses available</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span className="stat-icon green">✓</span>
              <span className="stat-label">RECORDS</span>
            </div>
            <h2>{students.length}</h2>
            <p>Student records maintained</p>
          </div>

        </section>

        {/* Main Layout */}
        <section className="content-layout">

          {/* Student Form */}
          <div className="panel form-panel">
            <div className="panel-heading">
              <div>
                <span className="section-number">01 / STUDENT DETAILS</span>
                <h2>{editId ? "Edit Student" : "Register Student"}</h2>
                <p>
                  {editId
                    ? "Update the selected student's information."
                    : "Enter the details to register a new student."}
                </p>
              </div>
              <span className="heading-icon">＋</span>
            </div>

            <form onSubmit={handleSubmit} className="student-form">

              <div className="form-group">
                <label htmlFor="student-name">Full Name</label>
                <input
                  id="student-name"
                  type="text"
                  placeholder="Enter student name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="student-email">Email Address</label>
                <input
                  id="student-email"
                  type="email"
                  placeholder="student@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="student-course">Course</label>
                <input
                  id="student-course"
                  type="text"
                  placeholder="Enter course name"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  required
                />
              </div>

              {error && <div className="alert error-alert">{error}</div>}
              {message && (
                <div className="alert success-alert">{message}</div>
              )}

              <div className="form-actions">
                <button
                  type="submit"
                  className="primary-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Please wait..."
                    : editId
                    ? "Save Changes"
                    : "＋  Register Student"}
                </button>

                {editId && (
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>
                )}
              </div>

            </form>
          </div>

          {/* Student Directory */}
          <div className="panel directory-panel" id="students">

            <div className="directory-heading">
              <div>
                <span className="section-number">02 / RECORDS</span>
                <h2>Student Directory</h2>
                <p>View and manage registered students.</p>
              </div>

              <span className="record-count">
                {students.length} Records
              </span>
            </div>

            {/* Search */}
            <div className="search-row">
              <span className="search-icon">⌕</span>
              <input
                type="text"
                placeholder="Search by name, email or course..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Table */}
            <div className="table-wrapper">
              <table className="student-table">
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>EMAIL ADDRESS</th>
                    <th>COURSE</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="4" className="table-message">
                        Loading student records...
                      </td>
                    </tr>
                  ) : filteredStudents.length > 0 ? (
                    filteredStudents.map((student) => (
                      <tr key={student.id}>
                        <td>
                          <div className="student-name-cell">
                            <span className="student-avatar">
                              {student.name.charAt(0).toUpperCase()}
                            </span>
                            <div>
                              <strong>{student.name}</strong>
                              <small>ID: {student.id}</small>
                            </div>
                          </div>
                        </td>

                        <td className="email-cell">{student.email}</td>

                        <td>
                          <span className="course-tag">
                            {student.course}
                          </span>
                        </td>

                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-btn"
                              onClick={() => handleEdit(student)}
                              title="Edit student"
                            >
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() => handleDelete(student.id)}
                              title="Delete student"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="table-message">
                        {search
                          ? "No matching students found."
                          : "No student records available. Register a student to get started."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="directory-footer">
              <span>Showing {filteredStudents.length} of {students.length} students</span>
              <span className="live-status">
                <span className="status-dot"></span>
                Connected to database
              </span>
            </div>

          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <span>© 2026 StudentHub. All rights reserved.</span>
          <span>Student Management Portal</span>
        </footer>

      </main>
    </div>
  );
}

export default App;
