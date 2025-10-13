const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT || 5432,
  ssl: {
    rejectUnauthorized: true // ✅ Azure PostgreSQL requires SSL
  },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});

async function createTablesIfNotExists() {
  const queries = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT UNIQUE NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT,
      description TEXT,
      location TEXT,
      date TEXT,
      time TEXT,
      maxParticipants INTEGER,
      managementCode TEXT,
      isPublic INTEGER DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS attendances (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      session_id INTEGER REFERENCES sessions(id) ON DELETE CASCADE,
      attendanceCode TEXT,
      UNIQUE(user_id, session_id)
    );
  `;
  await pool.query(queries);
  console.log('✅ Azure PostgreSQL tables checked/created successfully');
}

module.exports = { pool, createTablesIfNotExists };
