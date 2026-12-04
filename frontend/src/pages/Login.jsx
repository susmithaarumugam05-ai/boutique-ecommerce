
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
    const { loginUser } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await axios.post(
                "http://127.0.0.1:5000/auth/login",
                { email, password }
            );

            localStorage.setItem(
                "access_token",
                response.data.access_token
            );

          loginUser(response.data.user);

            if (response.data.user.role === "admin") {
                navigate("/admin");
            } else {
                navigate("/");
            }

        } catch (err) {
            setError(
                err.response?.data?.error ||
                "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-card" onSubmit={handleLogin}>

                <div className="auth-heading">
                    <p className="auth-brand">ELEGANCE</p>
                    <h2>Welcome Back</h2>
                    <p className="auth-subtitle">
                        Login to your Boutique account
                    </p>
                </div>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <div className="auth-form-fields">

                    <div className="auth-field">
                        <label htmlFor="login-email">
                            EMAIL ADDRESS
                        </label>

                        <input
                            id="login-email"
                            className="auth-input"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="login-password">
                            PASSWORD
                        </label>

                        <div className="password-wrapper">
                            <input
                                id="login-password"
                                className="auth-input"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? "HIDE" : "SHOW"}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="auth-button"
                        disabled={loading}
                    >
                        {loading ? "LOGGING IN..." : "LOGIN"}
                    </button>

                </div>

                <p className="auth-footer">
                    Don't have an account?{" "}
                    <Link to="/register">Register</Link>
                </p>

            </form>
        </div>
    );
}

export default Login;
