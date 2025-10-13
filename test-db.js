// test-db.js
import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

(async () => {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log('Connected to PostgreSQL! Current time:', res.rows[0]);
  } catch (err) {
    console.error('Connection error:', err);
  } finally {
    pool.end();
  }
})();
