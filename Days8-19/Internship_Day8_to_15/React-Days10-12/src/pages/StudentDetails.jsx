import { useParams, Link } from "react-router-dom";

const studentRecords = {
    1: { name: "Student One", course: "Computer Applications" },
    2: { name: "Student Two", course: "Information Technology" }
};

export default function StudentDetails() {
    const { studentId } = useParams();
    const student = studentRecords[studentId];

    if (!student) {
        return (
            <section className="page-width content-page">
                <p className="eyebrow">STUDENT RECORD</p>
                <h1>Student not found</h1>
                <p className="lead">No student record exists for ID {studentId}.</p>
                <Link className="text-link" to="/students">Back to students</Link>
            </section>
        );
    }

    return (
        <section className="page-width content-page">
            <p className="eyebrow">STUDENT RECORD / {studentId}</p>
            <h1>{student.name}</h1>
            <div className="detail-card">
                <p><strong>Student ID</strong><span>{studentId}</span></p>
                <p><strong>Course</strong><span>{student.course}</span></p>
            </div>
            <Link className="text-link" to="/students">← Back to students</Link>
        </section>
    );
}
