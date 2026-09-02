import { Outlet } from "react-router-dom";

import Navbar from "./NavBar/Navbar";
import BottomNav from "./BottomNav/bottomnav";

import "../styles/Layout.css";

function Layout() {
    return (
        <>
            <Navbar />

            <main className="main-content">
                <Outlet />
            </main>

            <BottomNav />
        </>
    );
}

export default Layout;