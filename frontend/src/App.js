import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Login";
import Dashboard from "./Dashboard";
import CategoryPage from "./CategoryPage";
import AddExpense from "./AddExpense";
import Layout from "./Layout";

function App() {

    const [dark, setDark] = useState(true);

    useEffect(() => {
        document.body.className = dark ? "dark" : "light";
    }, [dark]);

    return (
        <BrowserRouter>

            {/* 🔥 Toggle Button */}
            <button
                onClick={() => setDark(!dark)}
                className="theme-toggle"
            >
                {dark ? "🌙 Dark" : "☀️ Light"}
            </button>

            <Routes>
                <Route path="/" element={<Login />} />

                <Route element={<Layout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/category/:name" element={<CategoryPage />} />
                    <Route path="/add" element={<AddExpense />} />
                </Route>
            </Routes>

        </BrowserRouter>
    );
}

export default App;