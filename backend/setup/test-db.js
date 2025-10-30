// test-db.js
const mysql = require('mysql2/promise');
require('dotenv').config();

(async () => {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'luct_reporting'
    });
    const [rows] = await connection.query('SELECT 1+1 AS result');
    console.log('✅ Database connection successful:', rows);
    await connection.end();
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
  }
})();
