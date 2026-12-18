import { Link } from "react-router-dom";

export default function Home({ title, description }) {
    return (
        <section className="hero page-width">
            <div className="hero-copy">
                <p className="eyebrow">WELCOME</p>
                <h1>{title}</h1>
                <p className="lead">{description}</p>
                <Link className="primary-link" to="/students">View students <span>→</span></Link>
            </div>
            <div className="hero-panel">
                <div className="hero-panel-top">STUDENT PORTAL</div>
                <div className="hero-number">01</div>
                <p>Reusable components<br />Clear navigation<br />Interactive forms</p>
            </div>
        </section>
    );
}
