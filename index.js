const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const con = mysql.createConnection({
  host: "sql12.freesqldatabase.com",
  user: "sql12818628",
  password: "4r8v28ZNZR",
  database: "sql12818628",
  port: 3306
});

con.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL");
  }
});

// GET request
app.get("/find", (req, res) => {

  const acronym = req.query.acronym;

  if (!acronym) {
    return res.status(400).json({ message: "Acronym is required" });
  }

  const sql = "SELECT fullform FROM acronym WHERE UPPER(acronym) = ?";

  con.query(sql, [acronym.toUpperCase()], (err, result) => {

    if (err) {
      console.log("DB ERROR:", err);
      return res.status(500).json({ message: err.message });
    }

    if (result.length > 0) {
      res.status(200).json({ result: result[0].fullform });
    } else {
      res.status(404).json({ result: "Not in database" });
    }

  });
});

// Start Server (IMPORTANT for Render)
app.listen(process.env.PORT || 5000, () => {
  console.log("Server running");
});