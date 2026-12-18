import { NavLink } from "react-router-dom";

export default function Header({ title }) {
    return (
        <header className="site-header">
            <div className="nav-shell">
                <NavLink className="brand" to="/">{title}</NavLink>
                <nav className="nav-links" aria-label="Main navigation">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/about">About</NavLink>
                    <NavLink to="/students">Students</NavLink>
                    <NavLink to="/contact">Contact</NavLink>
                    <NavLink className="nav-cta" to="/register">Register</NavLink>
                </nav>
            </div>
        </header>
    );
}
