import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";

import "./Auth.css";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit(event) {

        event.preventDefault();

        if (email.trim() === "" || password.trim() === "") {
            alert("Please enter your email and password.");
            return;
        }

        const { data, error } =
            await supabase.auth.signInWithPassword({
                email: email.trim(),
                password: password,
            });

        if (error) {
            console.error("Login error:", error);
            alert(error.message);
            return;
        }

        console.log("Login successful:", data);

        navigate("/");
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
                    <Link to="/register">
                        Create account
                    </Link>
                </p>

            </div>

        </div>
    );
}

export default Login;