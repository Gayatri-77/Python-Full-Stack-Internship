import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <section className="page-width not-found">
            <p className="eyebrow">404 ERROR</p>
            <h1>Page not found</h1>
            <p className="lead">The page you are looking for does not exist.</p>
            <Link className="primary-link" to="/">Return home <span>→</span></Link>
        </section>
    );
}
