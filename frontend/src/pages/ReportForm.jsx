import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Alert, Row, Col } from 'react-bootstrap';
import axios from 'axios';

const ReportForm = () => {
    const [formData, setFormData] = useState({
        faculty_name: 'Faculty of Information Communication Technology',
        class_id: '',
        week_of_reporting: '',
        date_of_lecture: '',
        course_id: '',
        actual_students_present: '',
        venue: '',
        scheduled_lecture_time: '',
        topic_taught: '',
        learning_outcomes: '',
        lecturer_recommendations: ''
    });

    const [classes, setClasses] = useState([]);
    const [courses, setCourses] = useState([]);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const API_BASE_URL = 'http://localhost:5000/api';

    useEffect(() => {
        fetchClasses();
        fetchCourses();
    }, []);

    const fetchClasses = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/classes`);
            setClasses(response.data);
        } catch (error) {
            console.error('Error fetching classes:', error);
            setError('Failed to fetch classes from database');
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/courses`);
            setCourses(response.data);
        } catch (error) {
            console.error('Error fetching courses:', error);
            setError('Failed to fetch courses from database');
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            const response = await axios.post(`${API_BASE_URL}/reports`, formData);
            setMessage(response.data.message);
            
            // Reset form
            setFormData({
                faculty_name: 'Faculty of Information Communication Technology',
                class_id: '',
                week_of_reporting: '',
                date_of_lecture: '',
                course_id: '',
                actual_students_present: '',
                venue: '',
                scheduled_lecture_time: '',
                topic_taught: '',
                learning_outcomes: '',
                lecturer_recommendations: ''
            });
        } catch (err) {
            console.error('Error submitting report:', err);
            setError('Failed to submit report to database');
        }
    };

    return (
        <div className="container mt-4">
            <Card>
                <Card.Header>
                    <h3>📝 Submit New Report (Database)</h3>
                </Card.Header>
                <Card.Body>
                    {message && <Alert variant="success">{message}</Alert>}
                    {error && <Alert variant="danger">{error}</Alert>}
                    
                    <Form onSubmit={handleSubmit}>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Faculty Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="faculty_name"
                                        value={formData.faculty_name}
                                        onChange={handleChange}
                                        required
                                        readOnly
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Class Name</Form.Label>
                                    <Form.Select
                                        name="class_id"
                                        value={formData.class_id}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Class</option>
                                        {classes.map(cls => (
                                            <option key={cls.id} value={cls.id}>
                                                {cls.class_name} - {cls.course_code}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Week of Reporting</Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="week_of_reporting"
                                        value={formData.week_of_reporting}
                                        onChange={handleChange}
                                        min="1"
                                        max="52"
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Date of Lecture</Form.Label>
                                    <Form.Control
                                        type="date"
                                        name="date_of_lecture"
                                        value={formData.date_of_lecture}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Course</Form.Label>
                                    <Form.Select
                                        name="course_id"
                                        value={formData.course_id}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Course</option>
                                        {courses.map(course => (
                                            <option key={course.id} value={course.id}>
                                                {course.course_code} - {course.course_name}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Actual Students Present</Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="actual_students_present"
                                        value={formData.actual_students_present}
                                        onChange={handleChange}
                                        min="0"
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Venue</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="venue"
                                        value={formData.venue}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Scheduled Lecture Time</Form.Label>
                                    <Form.Control
                                        type="time"
                                        name="scheduled_lecture_time"
                                        value={formData.scheduled_lecture_time}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-3">
                            <Form.Label>Topic Taught</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                name="topic_taught"
                                value={formData.topic_taught}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Learning Outcomes</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                name="learning_outcomes"
                                value={formData.learning_outcomes}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Lecturer's Recommendations</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                name="lecturer_recommendations"
                                value={formData.lecturer_recommendations}
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Button variant="primary" type="submit" size="lg">
                            💾 Save to Database
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </div>
    );
};

export default ReportForm;