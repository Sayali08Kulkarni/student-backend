// Import required modules
const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bodyParser = require("body-parser");

// Initialize Express app
const app = express();

// Middleware setup
app.use(cors());
app.use(bodyParser.json());

// ✅ MySQL Database Connection
const db = mysql.createConnection({
  host: "localhost",     // or your remote DB host
  user: "root",          // change if different
  password: "",          // your MySQL password
  database: "student_db" // ensure this DB exists
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    console.error("❌ MySQL Connection Failed:", err);
  } else {
    console.log("✅ MySQL Connected Successfully!");
  }
});

// ✅ Root endpoint for testing
app.get("/", (req, res) => {
  res.send("🎓 Student Login Backend is Running Successfully!");
});

// ✅ Login endpoint
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Validate input
  if (!email || !password) {
    return res.status(400).json({ status: "fail", message: "Email and password required" });
  }

  // Query the database
  const sql = "SELECT * FROM students WHERE email = ? AND password = ?";
  db.query(sql, [email, password], (err, result) => {
    if (err) {
      console.error("❌ SQL Error:", err);
      return res.status(500).json({ status: "error", message: "Database error" });
    }

    if (result.length > 0) {
      res.json({ status: "success", message: "✅ Login successful", user: result[0] });
    } else {
      res.status(401).json({ status: "fail", message: "Invalid credentials ❌" });
    }
  });
});

// ✅ Start the server
app.listen(8081, () => {
  console.log("🚀 Server running on http://localhost:8081");
});
