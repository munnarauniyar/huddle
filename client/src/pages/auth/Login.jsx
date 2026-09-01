import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        console.log({
            email,
            password,
        });
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <img
                    src="/src/assets/huddle-logo.png"
                    alt="Huddle"
                    className="auth-logo"
                />

                <h2>Welcome back</h2>

                <p className="auth-subtitle">
                    Log in to continue to Huddle.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Email</label>

                    <input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Your password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                    />

                    <button
                        type="submit"
                        className="auth-button"
                    >
                        Log in
                    </button>

                </form>

                <p className="auth-switch">
                    Don't have an account?
                    <Link to="/register">Create account</Link>
                </p>

            </div>
        </div>
    );
}

export default Login;