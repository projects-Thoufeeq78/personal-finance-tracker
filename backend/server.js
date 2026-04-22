const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

// GET /transactions
app.get('/transactions', async (req, res) => {
  try {
    const { month } = req.query;
    let query = 'SELECT * FROM transactions ORDER BY date DESC';
    let values = [];
    if (month) {
      query = 'SELECT * FROM transactions WHERE TO_CHAR(date, \'YYYY-MM\') = $1 ORDER BY date DESC';
      values = [month];
    }
    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /transactions
app.post('/transactions', async (req, res) => {
  try {
    const { amount, type, category, date } = req.body;
    const query = 'INSERT INTO transactions (amount, type, category, date) VALUES ($1, $2, $3, $4) RETURNING *';
    const values = [amount, type, category, date];
    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /transactions/:id
app.delete('/transactions/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const query = 'DELETE FROM transactions WHERE id = $1';
    await pool.query(query, [id]);
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});