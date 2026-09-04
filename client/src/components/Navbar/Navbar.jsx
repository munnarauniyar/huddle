import { NavLink } from "react-router-dom";
import { Search, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

import huddleLogo from "../../assets/huddle-logo.png";

import "./Navbar.css";

function Navbar() {
    const { profile, logout } = useAuth();

    return (
        <header className="navbar">

            <div className="navbar-left">
                <NavLink to="/" className="navbar-logo">
                    <img
                        src={huddleLogo}
                        alt="Huddle"
                    />
                </NavLink>
            </div>

            <div className="navbar-center">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Home
                </NavLink>

                <NavLink
                    to="/communities"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Communities
                </NavLink>

                <NavLink
                    to="/chat"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Chat
                </NavLink>
            </div>

            <div className="navbar-right">

                <button className="navbar-icon">
                    <Search size={21} />
                </button>

                <NavLink
                    to={profile ? `/profile/${profile.username}` : "/login"}
                    className="navbar-profile"
                >
                    <User size={21} />
                </NavLink>

            </div>

            <button
                className="navbar-logout"
                onClick={logout}
            >
                Logout
            </button>

        </header>
    );
}

export default Navbar;