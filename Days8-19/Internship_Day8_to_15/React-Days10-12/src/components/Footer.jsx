export default function Footer({ label }) {
    return (
        <footer className="site-footer">
            <div className="footer-inner">
                <span>Student Portal</span>
                <span>{label}</span>
            </div>
        </footer>
    );
}
