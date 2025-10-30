const mysql = require('mysql2');

// Create connection without specifying database first
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: ''
});

console.log('🚀 Starting Database Setup...');

connection.connect((err) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
        console.log('💡 Make sure XAMPP MySQL is running');
        return;
    }

    console.log('✅ Connected to MySQL');

    // Execute queries one by one
    setupDatabase();
});

function setupDatabase() {
    const queries = [
        // Create database
        `CREATE DATABASE IF NOT EXISTS luct_reporting_system`,

        // Use database
        `USE luct_reporting_system`,

        // Drop tables if they exist
        `DROP TABLE IF EXISTS ratings`,
        `DROP TABLE IF EXISTS reports`,
        `DROP TABLE IF EXISTS classes`,
        `DROP TABLE IF EXISTS courses`,
        `DROP TABLE IF EXISTS faculties`,
        `DROP TABLE IF EXISTS users`,

        // Create users table
        `CREATE TABLE users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            full_name VARCHAR(150) NOT NULL,
            email VARCHAR(150) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            role ENUM('student','lecturer','prl','pl','admin') NOT NULL DEFAULT 'lecturer',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,

        `CREATE TABLE faculties (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(150) NOT NULL
        )`,

        // Create courses table
        `CREATE TABLE courses (
            id INT AUTO_INCREMENT PRIMARY KEY,
            faculty_id INT,
            name VARCHAR(200),
            code VARCHAR(50),
            assigned_lecturer_id INT,
            FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE SET NULL,
            FOREIGN KEY (assigned_lecturer_id) REFERENCES users(id) ON DELETE SET NULL
        )`,

        // Create classes table
        `CREATE TABLE classes (
            id INT AUTO_INCREMENT PRIMARY KEY,
            course_id INT,
            class_name VARCHAR(150),
            venue VARCHAR(150),
            scheduled_time VARCHAR(50),
            total_registered INT DEFAULT 0,
            lecturer_id INT,
            FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
            FOREIGN KEY (lecturer_id) REFERENCES users(id) ON DELETE SET NULL
        )`,

        // Create reports table
        `CREATE TABLE reports (
            id INT AUTO_INCREMENT PRIMARY KEY,
            class_id INT,
            week_of_reporting INT,
            date_of_lecture DATE,
            lecturer_id INT,
            actual_present INT,
            topic_taught TEXT,
            learning_outcomes TEXT,
            lecturer_recommendations TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE,
            FOREIGN KEY (lecturer_id) REFERENCES users(id) ON DELETE SET NULL
        )`,

        // Create ratings table
        `CREATE TABLE ratings (
            id INT AUTO_INCREMENT PRIMARY KEY,
            student_id INT,
            lecturer_id INT,
            class_id INT,
            rating INT NOT NULL,
            feedback TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (lecturer_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE CASCADE
        )`,

        // Insert sample users
        `INSERT INTO users (full_name, email, password, role) VALUES
        ('Admin User','admin@luct.edu','adminpass','admin'),
        ('Lecturer One','lecturer1@luct.edu','lectpass1','lecturer'),
        ('Lecturer Two','lecturer2@luct.edu','lectpass2','lecturer'),
        ('PRL User','prl@luct.edu','prlpass','prl'),
        ('PL User','pl@luct.edu','plpass','pl'),
        ('Student One','student1@luct.edu','studpass','student')`,

        `INSERT INTO faculties (name) VALUES ('Faculty of Information Communication Technology')`,

        // Insert sample courses
        `INSERT INTO courses (faculty_id, name, code, assigned_lecturer_id) VALUES
        (1,'Web Application Development','DIWA2110',2),
        (1,'Database Systems','DBS1101',3)`,

        // Insert sample classes
        `INSERT INTO classes (course_id, class_name, venue, scheduled_time, total_registered) VALUES
        (1,'DIWA2110 - A','Room 101','08:00 - 10:00',40),
        (1,'DIWA2110 - B','Room 102','10:00 - 12:00',35),
        (2,'DBS1101 - A','Room 201','13:00 - 15:00',45)`,

        // Insert sample report
        `INSERT INTO reports (class_id, week_of_reporting, date_of_lecture, lecturer_id, actual_present, topic_taught, learning_outcomes, lecturer_recommendations) VALUES
        (1,6,'2025-03-10',2,36,'Intro to React','Understand components and props','Continue with hands-on lab'),
        (1,7,'2025-03-17',2,34,'State & Hooks','UseState and UseEffect basics','Give more examples on hooks'),
        (2,6,'2025-03-10',2,30,'Routing','React Router basics','Assign project work')`,

        `INSERT INTO ratings (student_id, lecturer_id, class_id, rating, feedback) VALUES
        (6,2,1,5,'Great class, very informative!'),
        (6,2,1,4,'Good content, but a bit fast-paced.'),
        (6,3,3,5,'Excellent explanation of database concepts.')`,

        // Create comprehensive view combining all tables
        `CREATE OR REPLACE VIEW all_data_view AS
        SELECT
            r.id as report_id,
            r.week_of_reporting,
            r.date_of_lecture,
            r.actual_present,
            r.topic_taught,
            r.learning_outcomes,
            r.lecturer_recommendations,
            r.created_at as report_created_at,

            -- Class information
            cl.id as class_id,
            cl.class_name,
            cl.total_registered as total_registered_students,
            cl.venue as class_venue,
            cl.scheduled_time as class_scheduled_time,
            cl.lecturer_id as class_lecturer_id,

            -- Course information
            c.id as course_id,
            c.name as course_name,
            c.code as course_code,
            c.assigned_lecturer_id,

            -- Faculty information
            f.id as faculty_id,
            f.name as faculty_name,

            -- Lecturer information (from users table)
            ul.id as lecturer_id,
            ul.full_name as lecturer_name,
            ul.email as lecturer_email,
            ul.role as lecturer_role,

            -- Student information (from users table via ratings)
            ust.id as student_id,
            ust.full_name as student_name,
            ust.email as student_email,
            ust.role as student_role,

            -- Ratings information
            rat.id as rating_id,
            rat.rating as rating_value,
            rat.feedback as rating_feedback,
            rat.created_at as rating_created_at

        FROM reports r
        LEFT JOIN classes cl ON r.class_id = cl.id
        LEFT JOIN courses c ON cl.course_id = c.id
        LEFT JOIN faculties f ON c.faculty_id = f.id
        LEFT JOIN users ul ON r.lecturer_id = ul.id
        LEFT JOIN ratings rat ON rat.class_id = cl.id
        LEFT JOIN users ust ON rat.student_id = ust.id

        ORDER BY r.date_of_lecture DESC, r.id DESC`
    ];

    console.log('📦 Creating database and tables...');

    executeQueries(queries, 0);
}

function executeQueries(queries, index) {
    if (index >= queries.length) {
        // All queries completed, verify setup
        verifySetup();
        return;
    }

    console.log(`   Executing query ${index + 1}/${queries.length}...`);

    connection.query(queries[index], (err, results) => {
        if (err) {
            console.error(`❌ Error executing query ${index + 1}:`, err.message);
            console.log('   Query:', queries[index]);
            connection.end();
            return;
        }

        // Move to next query
        executeQueries(queries, index + 1);
    });
}

function verifySetup() {
    console.log('✅ All tables created successfully!');
    console.log('🔍 Verifying setup...');

    // Switch to our database for verification
    connection.query('USE luct_reporting_system', (err) => {
        if (err) {
            console.error('❌ Error using database:', err.message);
            connection.end();
            return;
        }

        // Get all tables
        connection.query('SHOW TABLES', (err, tables) => {
            if (err) {
                console.error('❌ Error getting tables:', err.message);
                connection.end();
                return;
            }

            console.log('📋 Created Tables:');
            tables.forEach(row => {
                console.log('   ✅', Object.values(row)[0]);
            });

            // Get record counts
            const countQueries = [
                'SELECT COUNT(*) as count FROM users',
                'SELECT COUNT(*) as count FROM courses',
                'SELECT COUNT(*) as count FROM classes',
                'SELECT COUNT(*) as count FROM reports',
                'SELECT COUNT(*) as count FROM ratings'
            ];

            const tableNames = ['users', 'courses', 'classes', 'reports', 'ratings'];
            let completed = 0;

            tableNames.forEach((tableName, index) => {
                connection.query(countQueries[index], (err, results) => {
                    if (err) {
                        console.error(`❌ Error counting ${tableName}:`, err.message);
                    } else {
                        console.log(`   📝 ${tableName}: ${results[0].count} records`);
                    }

                    completed++;
                    if (completed === tableNames.length) {
                        // All count queries completed
                        console.log('\n🎉 Database setup completed successfully!');
                        console.log('📧 Demo login accounts:');
                        console.log('   lecturer@luct.ac.ls / password');
                        console.log('   student@luct.ac.ls / password');
                        console.log('   principal@luct.ac.ls / password');
                        console.log('   program@luct.ac.ls / password');
                        
                        connection.end();
                    }
                });
            });
        });
    });
}
