const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { verifyToken } = require('../middleware/auth');

router.get('/', verifyToken, async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT r.*, u.full_name as student_name, rep.topic_taught as report_topic
      FROM ratings r
      LEFT JOIN users u ON u.id = r.student_id
      LEFT JOIN reports rep ON rep.id = r.report_id
      ORDER BY r.created_at DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
