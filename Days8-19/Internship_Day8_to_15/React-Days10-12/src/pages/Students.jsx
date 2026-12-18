import { Link } from "react-router-dom";

const studentRecords = [
    { id: 1, name: "Student One", course: "Computer Applications" },
    { id: 2, name: "Student Two", course: "Information Technology" }
];

export default function Students() {
    return (
        <section className="page-width content-page">
            <p className="eyebrow">DIRECTORY</p>
            <h1>Students</h1>
            <p className="lead">Select a record to view its dynamic route details.</p>
            <div className="student-grid">
                {studentRecords.map((student) => (
                    <article className="student-card" key={student.id}>
                        <div className="student-avatar">{student.id}</div>
                        <div><h2>{student.name}</h2><p>{student.course}</p></div>
                        <Link to={`/students/${student.id}`} aria-label={`View ${student.name}`}>View →</Link>
                    </article>
                ))}
            </div>
        </section>
    );
}
