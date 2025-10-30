const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const pool = require('./config/db');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const authRoutes = require('./routes/auth');
const coursesRoutes = require('./routes/courses');
const reportsRoutes = require('./routes/reports');
const usersRoutes = require('./routes/users');
const facultiesRoutes = require('./routes/faculties');
const classesRoutes = require('./routes/classes');
const ratingsRoutes = require('./routes/ratings');
const databaseRoutes = require('./routes/database');

app.use('/api/auth', authRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/faculties', facultiesRoutes);
app.use('/api/classes', classesRoutes);
app.use('/api/ratings', ratingsRoutes);
app.use('/api/database', databaseRoutes);

// Test route
app.get('/', (req, res) => {
    res.json({
        message: 'LUCT Reporting System Backend is running!',
        database: 'Connected to luct_reporting database'
    });
});

// Legacy endpoints for backward compatibility (remove mock data)
app.get('/api/classes', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT cl.*, c.name as course_name, c.code as course_code, u.full_name as lecturer_name
            FROM classes cl
            JOIN courses c ON c.id = cl.course_id
            LEFT JOIN users u ON u.id = c.assigned_lecturer_id
        `);
        res.json(rows);
    } catch (err) {
        console.error('Error fetching classes:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

app.get('/api/courses', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT c.*, f.name as faculty_name, u.full_name as lecturer_name
            FROM courses c
            LEFT JOIN faculties f ON f.id = c.faculty_id
            LEFT JOIN users u ON u.id = c.assigned_lecturer_id
        `);
        res.json(rows);
    } catch (err) {
        console.error('Error fetching courses:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

app.get('/api/reports', async (req, res) => {
    try {
        const [rows] = await pool.execute(`
            SELECT r.*, cl.class_name, cl.total_registered, c.name as course_name, c.code as course_code, u.full_name as lecturer_name
            FROM reports r
            JOIN classes cl ON cl.id = r.class_id
            JOIN courses c ON c.id = cl.course_id
            JOIN users u ON u.id = r.lecturer_id
            ORDER BY r.date_of_lecture DESC
        `);
        res.json(rows);
    } catch (err) {
        console.error('Error fetching reports:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

app.post('/api/reports', async (req, res) => {
    console.log('📝 Report submitted:', req.body);

    try {
        const { class_id, week_of_reporting, date_of_lecture, actual_present, topic_taught, learning_outcomes, lecturer_recommendations } = req.body;
        const lecturer_id = req.user ? req.user.id : 1; // Default to first user if no auth

        const [result] = await pool.execute(
            `INSERT INTO reports (class_id, week_of_reporting, date_of_lecture, lecturer_id, actual_present, topic_taught, learning_outcomes, lecturer_recommendations) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [class_id, week_of_reporting, date_of_lecture, lecturer_id, actual_present, topic_taught, learning_outcomes, lecturer_recommendations]
        );

        res.json({
            message: 'Report submitted successfully!',
            reportId: result.insertId
        });
    } catch (err) {
        console.error('Error creating report:', err);
        res.status(500).json({ error: 'Server error' });
    }
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 API endpoints available:`);
    console.log(`   GET  /api/classes`);
    console.log(`   GET  /api/courses`);
    console.log(`   GET  /api/reports`);
    console.log(`   POST /api/reports`);
    console.log(`   GET  /api/ratings`);
    console.log(`   GET  /api/users`);
    console.log(`   GET  /api/faculties`);
});
