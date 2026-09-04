import { NavLink } from "react-router-dom";
import {
    Home,
    Users,
    MessageCircle,
    User
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

import "./BottomNav.css";

function BottomNav() {

    const { profile } = useAuth();

    return (
        <nav className="bottom-nav">

            <NavLink
                to="/"
                className={({ isActive }) =>
                    isActive ? "bottom-link active" : "bottom-link"
                }
            >
                <Home size={21} />
                <span>Home</span>
            </NavLink>

            <NavLink
                to="/communities"
                className={({ isActive }) =>
                    isActive ? "bottom-link active" : "bottom-link"
                }
            >
                <Users size={21} />
                <span>Communities</span>
            </NavLink>

            <NavLink
                to="/chat"
                className={({ isActive }) =>
                    isActive ? "bottom-link active" : "bottom-link"
                }
            >
                <MessageCircle size={21} />
                <span>Chat</span>
            </NavLink>

            
            <NavLink
                to={profile ? `/profile/${profile.username}` : "/login"}
                className={({ isActive }) =>
                    isActive ? "bottom-link active" : "bottom-link"
                }
            >
                <User size={21} />
                <span>Profile</span>
            </NavLink>

        </nav>
    );
}

export default BottomNav;