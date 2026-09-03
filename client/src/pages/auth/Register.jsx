import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import "./Auth.css";


function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();

        if (
            name.trim() === "" ||
            username.trim() === "" ||
            email.trim() === "" ||
            password.trim() === ""
        ) {
            alert("Please fill in all fields.");
            return;
        }

        const cleanUsername = username
            .trim()
            .replace(/^@/, "")
            .toLowerCase();

        // Check username first
        const { data: existingUser, error: usernameError } =
            await supabase
                .from("profiles")
                .select("id")
                .eq("username", cleanUsername)
                .maybeSingle();

        if (usernameError) {
            console.error(usernameError);
            alert("Could not check username. Please try again.");
            return;
        }

        if (existingUser) {
            alert("Username is already taken.");
            return;
        }

        // Create authentication account
        const { data, error } =
            await supabase.auth.signUp({
                email: email.trim(),
                password: password,
            });

        if (error) {
            console.error(error);
            alert(error.message);
            return;
        }

        const user = data.user;

        if (!user) {
            alert("Account could not be created.");
            return;
        }

        // Create profile
        const { error: profileError } =
            await supabase
                .from("profiles")
                .insert({
                    id: user.id,
                    username: cleanUsername,
                    full_name: name.trim(),
                });

        if (profileError) {
            console.error(profileError);
            alert("Account created, but profile setup failed.");
            return;
        }

        alert("Account created successfully!");

        navigate("/login");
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