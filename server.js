const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));

// 🔴 REPLACE WITH YOUR RDS ENDPOINT
const db = mysql.createConnection({
  host: "database-2.cna8u4gy0jo9.ap-south-1.rds.amazonaws.com",
  user: "admin",
  password: "password123",
  database: "grocery_db"
});

// GET PRODUCTS
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    res.json(result);
  });
});

// ADD ORDER
app.post("/checkout", (req, res) => {
  const { items } = req.body;

  db.query("INSERT INTO orders(details) VALUES(?)", [JSON.stringify(items)], () => {
    res.send("Order placed successfully");
  });
});

// HEALTH CHECK
app.get("/", (req, res) => {
  res.send("Grocery app running");
});

app.listen(80, "0.0.0.0");