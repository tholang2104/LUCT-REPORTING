CREATE DATABASE IF NOT EXISTS luct_reporting_system;
USE luct_reporting_system;

-- Create tables
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'lecturer', 'principal_lecturer', 'program_leader') NOT NULL,
    name VARCHAR(255) NOT NULL,
    faculty VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    course_code VARCHAR(50) UNIQUE NOT NULL,
    course_name VARCHAR(255) NOT NULL,
    program_leader_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE classes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    class_name VARCHAR(255) NOT NULL,
    course_id INT,
    lecturer_id INT,
    total_registered_students INT DEFAULT 0,
    venue VARCHAR(255),
    scheduled_time TIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE reports (
    id INT PRIMARY KEY AUTO_INCREMENT,
    faculty_name VARCHAR(255) NOT NULL,
    class_id INT,
    week_of_reporting INT NOT NULL,
    date_of_lecture DATE NOT NULL,
    course_id INT,
    lecturer_id INT,
    actual_students_present INT NOT NULL,
    venue VARCHAR(255) NOT NULL,
    scheduled_lecture_time TIME NOT NULL,
    topic_taught TEXT NOT NULL,
    learning_outcomes TEXT NOT NULL,
    lecturer_recommendations TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ratings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    report_id INT,
    student_id INT,
    rating_value INT CHECK (rating_value >= 1 AND rating_value <= 5),
    understanding_rating INT,
    preparation_rating INT,
    communication_rating INT,
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO users (email, password, role, name, faculty) VALUES
('lecturer@luct.ac.ls', 'password', 'lecturer', 'Sir Tsekiso Thokoana', 'Faculty of Information Communication Technology'),
('student@luct.ac.ls', 'password', 'student', 'Student User', 'Faculty of Information Communication Technology'),
('principal@luct.ac.ls', 'password', 'principal_lecturer', 'Principal Lecturer', 'Faculty of Information Communication Technology'),
('program@luct.ac.ls', 'password', 'program_leader', 'Program Leader', 'Faculty of Information Communication Technology');

INSERT INTO courses (course_code, course_name) VALUES
('DIWA2110', 'Web Application Development'),
('DIDB2105', 'Database Management Systems'),
('DIPS2102', 'Programming Fundamentals'),
('DINW2108', 'Network Fundamentals');

INSERT INTO classes (class_name, course_id, lecturer_id, total_registered_students, venue) VALUES
('IT Year 1 Group A', 1, 1, 45, 'Room 101'),
('BIT Year 2 Group B', 2, 1, 38, 'Lab 205'),
('BBIT Year 3 Group C', 3, 1, 42, 'Room 303');

-- Show results
SHOW TABLES;
SELECT 'Database setup complete!' as status;
-- Create database
CREATE DATABASE IF NOT EXISTS luct_reporting_system;

-- Use the database
USE luct_reporting_system;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('student', 'lecturer', 'principal_lecturer', 'program_leader') NOT NULL,
    name VARCHAR(255) NOT NULL,
    faculty VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    course_code VARCHAR(50) UNIQUE NOT NULL,
    course_name VARCHAR(255) NOT NULL,
    program_leader_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create classes table
CREATE TABLE IF NOT EXISTS classes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    class_name VARCHAR(255) NOT NULL,
    course_id INT,
    lecturer_id INT,
    total_registered_students INT DEFAULT 0,
    venue VARCHAR(255),
    scheduled_time TIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create reports table
CREATE TABLE IF NOT EXISTS reports (
    id INT PRIMARY KEY AUTO_INCREMENT,
    faculty_name VARCHAR(255) NOT NULL,
    class_id INT,
    week_of_reporting INT NOT NULL,
    date_of_lecture DATE NOT NULL,
    course_id INT,
    lecturer_id INT,
    actual_students_present INT NOT NULL,
    venue VARCHAR(255) NOT NULL,
    scheduled_lecture_time TIME NOT NULL,
    topic_taught TEXT NOT NULL,
    learning_outcomes TEXT NOT NULL,
    lecturer_recommendations TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create ratings table
CREATE TABLE IF NOT EXISTS ratings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    report_id INT,
    student_id INT,
    rating_value INT CHECK (rating_value >= 1 AND rating_value <= 5),
    understanding_rating INT,
    preparation_rating INT,
    communication_rating INT,
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT IGNORE INTO users (email, password, role, name, faculty) VALUES
('lecturer@luct.ac.ls', 'password', 'lecturer', 'Sir Tsekiso Thokoana', 'Faculty of Information Communication Technology'),
('student@luct.ac.ls', 'password', 'student', 'Student User', 'Faculty of Information Communication Technology'),
('principal@luct.ac.ls', 'password', 'principal_lecturer', 'Principal Lecturer', 'Faculty of Information Communication Technology'),
('program@luct.ac.ls', 'password', 'program_leader', 'Program Leader', 'Faculty of Information Communication Technology');

INSERT IGNORE INTO courses (course_code, course_name) VALUES
('DIWA2110', 'Web Application Development'),
('DIDB2105', 'Database Management Systems'),
('DIPS2102', 'Programming Fundamentals'),
('DINW2108', 'Network Fundamentals');

INSERT IGNORE INTO classes (class_name, course_id, lecturer_id, total_registered_students, venue) VALUES
('IT Year 1 Group A', 1, 1, 45, 'Room 101'),
('BIT Year 2 Group B', 2, 1, 38, 'Lab 205'),
('BBIT Year 3 Group C', 3, 1, 42, 'Room 303');

INSERT IGNORE INTO reports (faculty_name, class_id, week_of_reporting, date_of_lecture, course_id, lecturer_id, actual_students_present, venue, scheduled_lecture_time, topic_taught, learning_outcomes, lecturer_recommendations) VALUES
('Faculty of Information Communication Technology', 1, 6, '2024-03-15', 1, 1, 40, 'Room 101', '10:00:00', 'React Components and Props', 'Students should understand React components and props usage', 'More practical examples needed');

-- Show results
SHOW TABLES;