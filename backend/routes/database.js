const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { verifyToken } = require('../middleware/auth');

// Get all data from the combined view
router.get('/all-data', verifyToken, async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM all_data_view');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching all data view:', err);
    res.status(500).json({ error: 'Server error fetching combined data' });
  }
});

module.exports = router;
