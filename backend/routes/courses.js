const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { verifyToken } = require('../middleware/auth');

router.get('/', verifyToken, async (req, res) => {
  try {
    const [rows] = await pool.execute(`SELECT c.*, f.name as faculty_name FROM courses c LEFT JOIN faculties f ON f.id = c.faculty_id`);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Add new course
router.post('/', verifyToken, async (req, res) => {
  try {
    const { course_code, course_name, faculty_id } = req.body;
    const [result] = await pool.execute(
      `INSERT INTO courses (course_code, course_name, faculty_id) VALUES (?, ?, ?)`,
      [course_code, course_name, faculty_id || null]
    );
    res.json({ success: true, id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update course
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { course_code, course_name, faculty_id } = req.body;
    await pool.execute(
      `UPDATE courses SET course_code = ?, course_name = ?, faculty_id = ? WHERE id = ?`,
      [course_code, course_name, faculty_id || null, id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete course
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute(`DELETE FROM courses WHERE id = ?`, [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
