import { Link, useRouteError } from "react-router-dom";

function NotFound() {
    const error = useRouteError();

    return (
        <div className="error-container">
            <h2>404 - Page Not Found</h2>
            <p>Sorry, the page you're looking doesn't exist.</p>
            <Link to="/">Go Home</Link>
        </div>
    )
}

export default NotFound;