import { Outlet } from "react-router-dom";

import Navbar from "./NavBar/Navbar";
import BottomNav from "./BottomNav/bottomnav";

function Layout() {
    return (
        <>
            <Navbar />

            <main>
                <Outlet />
            </main>

            <BottomNav />
        </>
    );
}

export default Layout;