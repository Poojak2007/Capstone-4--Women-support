
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { isAuthenticated, logout, admin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <header className="navbar">
            <Link to="/" className="brand">
                <span className="brand-icon">♡</span>
                <span>WomenCare</span>
            </Link>

            <nav className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/resources">Resources</Link>

                {isAuthenticated ? (
                    <>
                        <Link to="/admin/dashboard">Dashboard</Link>
                        <span className="admin-name">
                            {admin?.name || "Admin"}
                        </span>
                        <button
                            className="nav-logout"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <Link to="/admin/login" className="nav-login">
                        Admin Login
                    </Link>
                )}
            </nav>
        </header>
    );
}

export default Navbar;
