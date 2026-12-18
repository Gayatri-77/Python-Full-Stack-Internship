export default function About() {
    return (
        <section className="page-width content-page">
            <p className="eyebrow">ABOUT</p>
            <h1>About this application</h1>
            <p className="lead">This React application demonstrates reusable components, props, state, form handling, and client-side routing.</p>
            <div className="info-grid">
                <article className="info-card"><h2>Components</h2><p>The interface is divided into reusable parts such as the header and footer.</p></article>
                <article className="info-card"><h2>State</h2><p>React state keeps the form and displayed student details in sync.</p></article>
                <article className="info-card"><h2>Routing</h2><p>React Router changes pages without a full browser reload.</p></article>
            </div>
        </section>
    );
}
