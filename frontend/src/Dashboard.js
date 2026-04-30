import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Pie } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard() {
    const navigate = useNavigate();

    // 🔐 LOGIN CHECK
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/");
        }
    }, []);

    // 🔥 Dummy Data
    const [expenses, setExpenses] = useState([
        { id: 1, category: "Food", amount: 200, description: "Lunch" },
        { id: 2, category: "Shopping", amount: 1200, description: "Clothes" },
        { id: 3, category: "Travel", amount: 500, description: "Auto" },
        { id: 4, category: "Food", amount: 150, description: "Snacks" },
        { id: 5, category: "Bills", amount: 2000, description: "Electricity" },
        { id: 6, category: "Food", amount: 300, description: "Dinner" },
        { id: 7, category: "Entertainment", amount: 400, description: "Movie" },
        { id: 8, category: "Travel", amount: 800, description: "Cab" },
        { id: 9, category: "Shopping", amount: 2500, description: "Shoes" },
        { id: 10, category: "Bills", amount: 1000, description: "Internet" },
        { id: 11, category: "Food", amount: 220, description: "Breakfast" },
        { id: 12, category: "Health", amount: 600, description: "Medicines" },
        { id: 13, category: "Travel", amount: 1500, description: "Train" },
        { id: 14, category: "Entertainment", amount: 700, description: "Games" },
        { id: 15, category: "Shopping", amount: 1800, description: "Bag" }
    ]);

    const [budget, setBudget] = useState(
        localStorage.getItem("budget") || 5000
    );
    const [inputBudget, setInputBudget] = useState("");

    // 🔓 LOGOUT
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    // 🔹 Total Expense
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    // 🔹 Remaining
    const remaining = budget - total;

    // 🔹 Category totals
    const categoryTotals = expenses.reduce((acc, e) => {
        const cat = e.category || "Other";
        acc[cat] = (acc[cat] || 0) + e.amount;
        return acc;
    }, {});

    // 🔹 Chart data
    const data = {
        labels: Object.keys(categoryTotals),
        datasets: [
            {
                label: "Expenses",
                data: Object.values(categoryTotals),
                backgroundColor: [
                    "#ff6384",
                    "#36a2eb",
                    "#ffce56",
                    "#4caf50",
                    "#9966ff",
                    "#ff9f40"
                ]
            }
        ]
    };

    // 🔹 Save Budget
    const saveBudget = () => {
        localStorage.setItem("budget", inputBudget);
        setBudget(Number(inputBudget));
        setInputBudget("");
    };

    // 🔥 Add Dummy Expense
    const addDummy = () => {
        const newExpense = {
            id: Date.now(),
            category: "Food",
            amount: Math.floor(Math.random() * 500 + 100),
            description: "New Expense"
        };
        setExpenses([...expenses, newExpense]);
    };

    return (
        <div className="container">

            {/* 🔥 LOGOUT BUTTON */}
            <button
                onClick={handleLogout}
                style={{
                    position: "fixed",
                    top: "15px",
                    right: "20px",
                    background: "#ef4444",
                    color: "white",
                    border: "none",
                    padding: "10px 16px",
                    borderRadius: "10px",
                    cursor: "pointer",
                    zIndex: 1000
                }}
            >
                🚪 Logout
            </button>

            <h1 className="title">💰 Dashboard</h1>

            {/* Budget */}
            <div className="card">
                <h2>📅 Monthly Budget</h2>

                <input
                    placeholder="Enter budget"
                    value={inputBudget}
                    onChange={(e) => setInputBudget(e.target.value)}
                />

                <button className="btn primary" onClick={saveBudget}>
                    Save
                </button>
            </div>

            {/* Summary */}
            <div className="card summary">
                <h2>Total: ₹{total}</h2>

                <h3 style={{ color: remaining >= 0 ? "lightgreen" : "red" }}>
                    Remaining: ₹{remaining}
                </h3>

                <div style={{
                    height: "10px",
                    background: "#333",
                    borderRadius: "10px",
                    marginTop: "10px"
                }}>
                    <div style={{
                        width: `${Math.min((total / budget) * 100, 100)}%`,
                        background: remaining >= 0 ? "lime" : "red",
                        height: "100%",
                        borderRadius: "10px"
                    }}></div>
                </div>
            </div>

            {/* Add dummy */}
            <button className="btn primary" onClick={addDummy}>
                + Add Random Expense
            </button>

            {/* Chart */}
            <div className="chart-box">
                <Pie data={data} />
            </div>

            {/* Categories */}
            <h2 style={{ marginTop: "30px" }}>Categories</h2>

            {Object.entries(categoryTotals).map(([cat, amount]) => (
                <div
                    key={cat}
                    className="card clickable"
                    onClick={() => navigate(`/category/${cat}`)}
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center"
                    }}
                >
                    <h3>{cat}</h3>
                    <p>₹{amount}</p>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;