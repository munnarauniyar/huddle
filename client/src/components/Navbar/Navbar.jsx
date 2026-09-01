import { NavLink } from "react-router-dom";
import { Search, User } from "lucide-react";

import huddleLogo from "../../assets/huddle-logo.png";

import "./Navbar.css";

function Navbar() {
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
                    to="/profile/munna"
                    className="navbar-profile"
                >
                    <User size={21} />
                </NavLink>

            </div>

        </header>
    );
}

export default Navbar;