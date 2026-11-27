import { NavLink } from "react-router-dom";

export const Footer = () => {
    return (
        <footer>
            <p>© 2026 MovieApp. All rights reserved.</p>
            <div>
                <NavLink to="#">Privacy Policy</NavLink>
                <NavLink to="#">Terms & Conditions</NavLink>
                <NavLink to="#">Contact Us</NavLink>
            </div>
        </footer>
    );
};
