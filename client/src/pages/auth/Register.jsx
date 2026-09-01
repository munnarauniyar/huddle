import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

function Register() {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        console.log({
            name,
            username,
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

                <h2>Create your account</h2>

                <p className="auth-subtitle">
                    Join communities. Connect with people.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Full name</label>
                    <input
                        type="text"
                        placeholder="Your name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />

                    <label>Username</label>
                    <input
                        type="text"
                        placeholder="@username"
                        value={username}
                        onChange={(event) =>
                            setUsername(event.target.value)
                        }
                    />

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
                        placeholder="Create a password"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                    />

                    <button type="submit" className="auth-button">
                        Create account
                    </button>

                </form>

                <p className="auth-switch">
                    Already have an account?
                    <Link to="/login">Log in</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;