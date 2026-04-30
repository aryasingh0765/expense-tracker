const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/login", (req, res) => {
  console.log("🔥 LOGIN HIT:", req.body);

  const { username, password } = req.body;

  if (username === "admin" && password === "admin") {
    return res.json({ token: "12345" });
  }

  return res.status(401).json({ message: "Invalid credentials" });
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});