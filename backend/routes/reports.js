const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { verifyToken } = require('../middleware/auth');
const ExcelJS = require('exceljs');

// Create report (lecturer)
router.post('/', verifyToken, async (req, res) => {
  try {
    const lecturer_id = req.user.id;
    const { class_id, week_of_reporting, date_of_lecture, actual_present, topic_taught, learning_outcomes, lecturer_recommendations } = req.body;
    const [result] = await pool.execute(
      `INSERT INTO reports (class_id, week_of_reporting, date_of_lecture, lecturer_id, actual_present, topic_taught, learning_outcomes, lecturer_recommendations) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [class_id, week_of_reporting, date_of_lecture, lecturer_id, actual_present, topic_taught, learning_outcomes, lecturer_recommendations]
    );
    res.json({ success: true, id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// List reports with filters + search
router.get('/', verifyToken, async (req, res) => {
  try {
    const { q, courseCode, lecturerId, lecturerCode, lecturerName, week, from, to, limit = 100, offset = 0 } = req.query;
    const params = [];
    let where = [];

    if (lecturerId) { where.push('r.lecturer_id = ?'); params.push(lecturerId); }
    if (lecturerCode) { where.push('u.email = ?'); params.push(lecturerCode); }
    if (lecturerName) { where.push('u.full_name = ?'); params.push(lecturerName); }
    if (week) { where.push('r.week_of_reporting = ?'); params.push(week); }
    if (from) { where.push('r.date_of_lecture >= ?'); params.push(from); }
    if (to) { where.push('r.date_of_lecture <= ?'); params.push(to); }
    if (courseCode) { where.push('c.code = ?'); params.push(courseCode); }
    if (q) {
      where.push('(u.full_name LIKE ? OR u.email LIKE ? OR c.name LIKE ? OR cl.class_name LIKE ? OR r.topic_taught LIKE ?)');
      const like = `%${q}%`;
      params.push(like, like, like, like, like);
    }

    const whereSQL = where.length ? 'WHERE ' + where.join(' AND ') : '';

    const sql = `
      SELECT r.*, cl.class_name, cl.total_registered, c.name as course_name, c.code as course_code, u.full_name as lecturer_name, u.email as lecturer_code
      FROM reports r
      JOIN classes cl ON cl.id = r.class_id
      JOIN courses c ON c.id = cl.course_id
      JOIN users u ON u.id = r.lecturer_id
      ${whereSQL}
      ORDER BY r.date_of_lecture DESC
      LIMIT ? OFFSET ?
    `;

    params.push(parseInt(limit, 10));
    params.push(parseInt(offset, 10));

    const [rows] = await pool.execute(sql, params);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Export reports to Excel
router.get('/export', verifyToken, async (req, res) => {
  try {
    const { from, to, lecturerCode, lecturerName } = req.query;
    const params = [];
    let where = [];
    if (from) { where.push('r.date_of_lecture >= ?'); params.push(from); }
    if (to) { where.push('r.date_of_lecture <= ?'); params.push(to); }
    if (lecturerCode) { where.push('u.email = ?'); params.push(lecturerCode); }
    if (lecturerName) { where.push('u.full_name = ?'); params.push(lecturerName); }
    const whereSQL = where.length ? 'WHERE ' + where.join(' AND ') : '';

    const sql = `
      SELECT r.*, cl.class_name, cl.total_registered, c.name as course_name, c.code as course_code, u.full_name as lecturer_name, u.email as lecturer_code
      FROM reports r
      JOIN classes cl ON cl.id = r.class_id
      JOIN courses c ON c.id = cl.course_id
      JOIN users u ON u.id = r.lecturer_id
      ${whereSQL}
      ORDER BY r.date_of_lecture DESC
    `;

    const [rows] = await pool.execute(sql, params);

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet('Reports');
    sheet.addRow(['ID','Course','Course Code','Class','Date','Week','Lecturer','Lecturer Code','Present','Registered','Topic','Learning Outcomes','Recommendations']);
    rows.forEach(r => {
      sheet.addRow([
        r.id, r.course_name, r.course_code, r.class_name, r.date_of_lecture, r.week_of_reporting, r.lecturer_name, r.lecturer_code, r.actual_present, r.total_registered, r.topic_taught, r.learning_outcomes, r.lecturer_recommendations
      ]);
    });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=reports.xlsx');
    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update report
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { class_id, week_of_reporting, date_of_lecture, actual_present, topic_taught, learning_outcomes, lecturer_recommendations } = req.body;
    await pool.execute(
      `UPDATE reports SET class_id = ?, week_of_reporting = ?, date_of_lecture = ?, actual_present = ?, topic_taught = ?, learning_outcomes = ?, lecturer_recommendations = ? WHERE id = ?`,
      [class_id, week_of_reporting, date_of_lecture, actual_present, topic_taught, learning_outcomes, lecturer_recommendations, id]
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete report
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    await pool.execute(`DELETE FROM reports WHERE id = ?`, [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
