const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",        // 👉 Replace with your MySQL username
  password: "divya023", // 👉 Replace with your MySQL password
  database: "form_app"
});

db.connect((err) => {
  if (err) {
    console.error("❌ DB Connection Failed:", err);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

// API Route
app.post("/submit", (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !phone || !message) {
    return res.status(400).json({ message: "All fields are required." });
  }

  const sql = "INSERT INTO contact_form (name, email, phone, message) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, email, phone, message], (err, result) => {
    if (err) {
      console.error("❌ Insert error:", err);
      return res.status(500).json({ message: "Error saving data." });
    }
    return res.json({ message: "Form submitted successfully!" });
  });
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
