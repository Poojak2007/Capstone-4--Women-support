
import React from "react";
import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div>
                <h2>♡ WomenCare</h2>
                <p>
                    Awareness, information and support for every woman.
                </p>
            </div>

            <div className="footer-links">
                <Link to="/">Home</Link>
                <Link to="/resources">Resources</Link>
                <Link to="/admin/login">Admin</Link>
            </div>

            <p className="copyright">
                © {new Date().getFullYear()} WomenCare. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;
