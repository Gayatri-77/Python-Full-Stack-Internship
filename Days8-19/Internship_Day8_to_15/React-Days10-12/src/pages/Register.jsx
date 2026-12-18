import { useState } from "react";

export default function Register() {
    const [formData, setFormData] = useState({ name: "", email: "", course: "" });
    const [errors, setErrors] = useState({});
    const [submittedStudent, setSubmittedStudent] = useState(null);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ...previous, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const newErrors = {};

        if (!formData.name.trim()) newErrors.name = "Enter the student name.";
        if (!formData.email.trim()) newErrors.email = "Enter the email address.";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Enter a valid email address.";
        if (!formData.course) newErrors.course = "Select a course.";

        setErrors(newErrors);
        if (Object.keys(newErrors).length === 0) {
            setSubmittedStudent({ ...formData });
            setFormData({ name: "", email: "", course: "" });
        }
    };

    return (
        <section className="page-width content-page">
            <p className="eyebrow">REGISTRATION</p>
            <h1>Student registration</h1>
            <p className="lead">Enter the details below. Submitted information will appear on this page.</p>

            <div className="register-layout">
                <form className="register-form" onSubmit={handleSubmit} noValidate>
                    <label htmlFor="name">Student name</label>
                    <input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Full name" />
                    {errors.name && <small className="error">{errors.name}</small>}

                    <label htmlFor="email">Email address</label>
                    <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="name@example.com" />
                    {errors.email && <small className="error">{errors.email}</small>}

                    <label htmlFor="course">Course</label>
                    <select id="course" name="course" value={formData.course} onChange={handleChange}>
                        <option value="">Select a course</option>
                        <option value="BCA">BCA</option>
                        <option value="MCA">MCA</option>
                        <option value="Computer Science">Computer Science</option>
                    </select>
                    {errors.course && <small className="error">{errors.course}</small>}

                    <button className="primary-button" type="submit">Submit registration</button>
                </form>

                <aside className="submitted-card" aria-live="polite">
                    <h2>Submitted details</h2>
                    {submittedStudent ? (
                        <div className="submitted-details">
                            <p><strong>Name</strong><span>{submittedStudent.name}</span></p>
                            <p><strong>Email</strong><span>{submittedStudent.email}</span></p>
                            <p><strong>Course</strong><span>{submittedStudent.course}</span></p>
                        </div>
                    ) : <p className="muted">Your submitted details will appear here.</p>}
                </aside>
            </div>
        </section>
    );
}
