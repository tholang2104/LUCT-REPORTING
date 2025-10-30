const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root', // Default XAMPP username
    password: '', // Default XAMPP password (empty)
    database: 'luct_reporting',
    port: 3306, // Default MySQL port
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const promisePool = pool.promise();

promisePool.getConnection((err, connection) => {
    if (err) {
        console.error('Database connection failed: ' + err.message);
        return;
    }
    console.log('✅ Connected to MySQL database: luct_reporting (id ' + connection.threadId + ')');
    connection.release();
});

module.exports = promisePool;
