import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";

function Layout() {

    const [dark, setDark] = useState(true);

    // 🔥 BODY THEME CONTROL
    useEffect(() => {
        document.body.className = dark ? "dark" : "light";
    }, [dark]);

    return (
        <div>

            <button
                onClick={() => setDark(!dark)}
                className="theme-toggle"
            >
                {dark ? "🌙 Dark" : "☀️ Light"}
            </button>

            <Outlet />

        </div>
    );
}

export default Layout;