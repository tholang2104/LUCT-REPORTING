const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { verifyToken } = require('../middleware/auth');

router.get('/', verifyToken, async (req, res) => {
  try {
    const [rows] = await pool.execute(`
      SELECT cl.*, c.name as course_name, c.code as course_code, u.full_name as lecturer_name
      FROM classes cl
      JOIN courses c ON c.id = cl.course_id
      LEFT JOIN users u ON u.id = cl.lecturer_id
      ORDER BY cl.class_name
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add new class
router.post('/', verifyToken, async (req, res) => {
  try {
    const { course_id, class_name, venue, scheduled_time, total_registered, lecturer_id } = req.body;
    const [result] = await pool.execute(
      `INSERT INTO classes (course_id, class_name, venue, scheduled_time, total_registered, lecturer_id) VALUES (?, ?, ?, ?, ?, ?)`,
      [course_id, class_name, venue || null, scheduled_time || null, total_registered || 0, lecturer_id || null]
    );
    res.json({ success: true, id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update class
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { course_id, class_name, venue, scheduled_time, total_registered, lecturer_id } = req.body;
    await pool.execute(
      `UPDATE classes SET course_id = ?, class_name = ?, venue = ?, scheduled_time = ?, total_registered = ?, lecturer_id = ? WHERE id = ?`,
      [course_id, class_name, venue || null, scheduled_time || null, total_registered || 0, lecturer_id || null, id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete class
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute(`DELETE FROM classes WHERE id = ?`, [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
