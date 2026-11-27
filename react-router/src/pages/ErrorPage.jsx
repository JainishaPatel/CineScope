import { useNavigate, useRouteError } from "react-router-dom";

export const ErrorPage = () => {
    const error = useRouteError();
    const navigate = useNavigate();
    const handleGoBack = () => navigate(-1);

    if (error.status === 404) {
        return (
            <div className="error-page">
                <h1>404</h1>
                <h2>Oops! Page Not Found</h2>
                <p>The page you are looking for doesn't exist.</p>
                {/* <NavLink to="/" className="error-btn">
                    Go to Home
                </NavLink> */}
                <button onClick={handleGoBack} className="error-btn">
                    Go Back
                </button>
            </div>
        );
    }
};
