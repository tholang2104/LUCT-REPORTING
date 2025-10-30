-- Create database and tables
CREATE DATABASE IF NOT EXISTS luct_reporting;
USE luct_reporting;

DROP TABLE IF EXISTS reports;
DROP TABLE IF EXISTS classes;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS faculties;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('student','lecturer','prl','pl','admin') NOT NULL DEFAULT 'lecturer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE faculties (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL
);

CREATE TABLE courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  faculty_id INT,
  name VARCHAR(200),
  code VARCHAR(50),
  assigned_lecturer_id INT,
  FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE SET NULL,
  FOREIGN KEY (assigned_lecturer_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE classes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  course_id INT,
  class_name VARCHAR(150),
  venue VARCHAR(150),
  scheduled_time VARCHAR(50),
  total_registered INT DEFAULT 0,
  lecturer_id INT,
  FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
  FOREIGN KEY (lecturer_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE ratings (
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
);

CREATE TABLE reports (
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
);

-- Seed users (passwords are plaintext here for seed — hash when using app)
INSERT INTO users (full_name, email, password, role) VALUES
('Admin User','admin@luct.edu','adminpass','admin'),
('Lecturer One','lecturer1@luct.edu','lectpass1','lecturer'),
('Lecturer Two','lecturer2@luct.edu','lectpass2','lecturer'),
('PRL User','prl@luct.edu','prlpass','prl'),
('PL User','pl@luct.edu','plpass','pl'),
('Student One','student1@luct.edu','studpass','student');

-- Seed faculties
INSERT INTO faculties (name) VALUES ('Faculty of Information Communication Technology');

-- Seed courses
INSERT INTO courses (faculty_id, name, code, assigned_lecturer_id) VALUES
(1,'Web Application Development','DIWA2110',2),
(1,'Database Systems','DBS1101',3);

-- Seed classes
INSERT INTO classes (course_id, class_name, venue, scheduled_time, total_registered) VALUES
(1,'DIWA2110 - A','Room 101','08:00 - 10:00',40),
(1,'DIWA2110 - B','Room 102','10:00 - 12:00',35),
(2,'DBS1101 - A','Room 201','13:00 - 15:00',45);

-- Seed reports
INSERT INTO reports (class_id, week_of_reporting, date_of_lecture, lecturer_id, actual_present, topic_taught, learning_outcomes, lecturer_recommendations) VALUES
(1,6,'2025-03-10',2,36,'Intro to React','Understand components and props','Continue with hands-on lab'),
(1,7,'2025-03-17',2,34,'State & Hooks','UseState and UseEffect basics','Give more examples on hooks'),
(2,6,'2025-03-10',2,30,'Routing','React Router basics','Assign project work');

-- Seed ratings
INSERT INTO ratings (student_id, lecturer_id, class_id, rating, feedback) VALUES
(6,2,1,5,'Great class, very informative!'),
(6,2,1,4,'Good content, but a bit fast-paced.'),
(6,3,3,5,'Excellent explanation of database concepts.');
