import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      if (!res.ok) {
        alert("Invalid credentials");
        return;
      }

      const token = await res.text();
      localStorage.setItem("token", token);

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
    }
  };

  return (
      <div className="login-bg">

        <div className="login-card">

          <h1 className="logo">💰 Expense Tracker</h1>
          <p className="subtitle">Manage your money like a pro</p>

          <div className="input-box">
            <input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="input-box">
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="login-btn" onClick={handleLogin}>
            Login →
          </button>

          <p className="demo">
            Demo: <b>aryan / 1234</b>
          </p>

        </div>

      </div>
  );
}

export default Login;