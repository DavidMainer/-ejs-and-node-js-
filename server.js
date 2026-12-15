import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import bcrypt from 'bcrypt';
import mysql from 'mysql2/promise';

const app = express();
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB,
  password: process.env.DB_PASSWORD
});

console.log(pool)
app.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM users");
    res.render('index', { users: rows });
  } catch (err) {
    console.error("DB ERROR:", err.message);
    res.status(500).send("DB Error: " + err.message);
  }
});   

app.listen(3000);   