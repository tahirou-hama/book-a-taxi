import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <section className="wrap section narrow not-found">
            <p className="error-code">404</p>
            <h1>Page not found</h1>
            <p className="lead">
                Sorry, the page you are looking for doesn't exist or may have been moved.
            </p>

            <div className="row">
                <Link to="/" className="btn">
                Back to Home
                </Link>

                <Link to="/services" className="btn btn-ghost">
                Explore services
                </Link>
            </div>
        </section>
    );
}