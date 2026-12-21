
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminLogin() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            await login(email, password);

            navigate("/admin/dashboard");
        } catch (err) {
            setError(err.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="login-page">
            <form className="login-card" onSubmit={handleLogin}>
                <div className="login-icon">♡</div>

                <span className="section-tag">ADMINISTRATION</span>
                <h1>Welcome Back</h1>
                <p>Login to manage portal resources.</p>

                {error && (
                    <div className="form-error">
                        {error}
                    </div>
                )}

                <label>Email Address</label>
                <input
                      type="email"
                      placeholder="Enter admin email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="off"
                      required
                />

                <label>Password</label>
                <input
                   type="password"
                   placeholder="Enter admin password"
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   autoComplete="new-password"
                   required
                />
                <button
                    type="submit"
                    className="primary-btn full-width"
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Login to Dashboard →"}
                </button>

                <Link to="/" className="back-link login-back">
                    ← Back to Home
                </Link>
            </form>
        </main>
    );
}

export default AdminLogin;
