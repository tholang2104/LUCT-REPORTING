import React, { useState, useEffect } from 'react';
import { Table, Card, Button, Alert, Modal, Form, Row, Col } from 'react-bootstrap';
import axios from 'axios';

const Classes = () => {
    const [classes, setClasses] = useState([]);
    const [courses, setCourses] = useState([]);
    const [lecturers, setLecturers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [selectedClass, setSelectedClass] = useState(null);
    const [message, setMessage] = useState('');

    const [formData, setFormData] = useState({
        course_id: '',
        class_name: '',
        venue: '',
        scheduled_time: '',
        total_registered: '',
        lecturer_id: ''
    });

    const API_BASE_URL = 'http://localhost:5000/api';

    useEffect(() => {
        fetchClasses();
        fetchCourses();
        fetchLecturers();
    }, []);

    const fetchClasses = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await axios.get(`${API_BASE_URL}/classes`);
            setClasses(response.data);
        } catch (error) {
            console.error('Error fetching classes:', error);
            setError('Failed to fetch classes from database');
        }
        setLoading(false);
    };

    const fetchCourses = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/courses`);
            setCourses(response.data);
        } catch (error) {
            console.error('Error fetching courses:', error);
        }
    };

    const fetchLecturers = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/users`);
            setLecturers(response.data.filter(user => user.role === 'lecturer'));
        } catch (error) {
            console.error('Error fetching lecturers:', error);
        }
    };

    const resetForm = () => {
        setFormData({
            course_id: '',
            class_name: '',
            venue: '',
            scheduled_time: '',
            total_registered: '',
            lecturer_id: ''
        });
        setSelectedClass(null);
        setIsEditing(false);
        setShowModal(false);
        setShowDeleteModal(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            if (isEditing) {
                await axios.put(`${API_BASE_URL}/classes/${selectedClass.id}`, formData);
                setMessage('✅ Class updated successfully!');
            } else {
                await axios.post(`${API_BASE_URL}/classes`, formData);
                setMessage('✅ Class added successfully!');
            }
            fetchClasses();
            resetForm();
        } catch (error) {
            console.error('Error saving class:', error);
            setError('❌ Failed to save class');
        }

        setTimeout(() => {
            setMessage('');
            setError('');
        }, 5000);
    };

    const handleEdit = (cls) => {
        setSelectedClass(cls);
        setFormData({
            course_id: cls.course_id,
            class_name: cls.class_name,
            venue: cls.venue || '',
            scheduled_time: cls.scheduled_time || '',
            total_registered: cls.total_registered || '',
            lecturer_id: cls.lecturer_id || ''
        });
        setIsEditing(true);
        setShowModal(true);
    };

    const handleDelete = (cls) => {
        setSelectedClass(cls);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        try {
            await axios.delete(`${API_BASE_URL}/classes/${selectedClass.id}`);
            setMessage('✅ Class deleted successfully!');
            fetchClasses();
            resetForm();
        } catch (error) {
            console.error('Error deleting class:', error);
            setError('❌ Failed to delete class');
        }

        setTimeout(() => {
            setMessage('');
            setError('');
        }, 5000);
    };

    return (
        <div className="container mt-4">
            {message && <Alert variant="success">{message}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}

            <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <h3>Classes</h3>
                    <Button variant="primary" onClick={() => setShowModal(true)}>
                        ➕ Add Class
                    </Button>
                </Card.Header>
                <Card.Body>
                    {loading ? (
                        <div className="text-center py-4">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading classes...</span>
                            </div>
                            <p className="mt-2 text-muted">Loading classes from database...</p>
                        </div>
                    ) : (
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>Class Name</th>
                                    <th>Course</th>
                                    <th>Lecturer</th>
                                    <th>Total Students</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {classes.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center text-muted py-4">
                                            No classes found. Add classes to courses first!
                                        </td>
                                    </tr>
                                ) : (
                                    classes.map(cls => (
                                        <tr key={cls.id}>
                                            <td>{cls.class_name}</td>
                                            <td>{cls.course_name}</td>
                                            <td>{cls.lecturer_name || 'Not assigned'}</td>
                                            <td>{cls.total_registered}</td>
                                            <td>
                                                <Button variant="outline-primary" size="sm" onClick={() => handleEdit(cls)}>
                                                    ✏️ Edit
                                                </Button>{' '}
                                                <Button variant="outline-danger" size="sm" onClick={() => handleDelete(cls)}>
                                                    🗑️ Delete
                                                </Button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </Table>
                    )}
                </Card.Body>
            </Card>

            {/* Add/Edit Modal */}
            <Modal show={showModal} onHide={resetForm} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>{isEditing ? 'Edit Class' : 'Add New Class'}</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Course *</Form.Label>
                                    <Form.Select
                                        value={formData.course_id}
                                        onChange={(e) => setFormData({...formData, course_id: e.target.value})}
                                        required
                                    >
                                        <option value="">Select Course</option>
                                        {courses.map(course => (
                                            <option key={course.id} value={course.id}>
                                                {course.code} - {course.name}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Class Name *</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="e.g., DIWA2110 - A"
                                        value={formData.class_name}
                                        onChange={(e) => setFormData({...formData, class_name: e.target.value})}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Venue</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="e.g., Room 101"
                                        value={formData.venue}
                                        onChange={(e) => setFormData({...formData, venue: e.target.value})}
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Scheduled Time</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="e.g., 08:00 - 10:00"
                                        value={formData.scheduled_time}
                                        onChange={(e) => setFormData({...formData, scheduled_time: e.target.value})}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Total Registered Students</Form.Label>
                                    <Form.Control
                                        type="number"
                                        placeholder="e.g., 40"
                                        value={formData.total_registered}
                                        onChange={(e) => setFormData({...formData, total_registered: e.target.value})}
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Lecturer</Form.Label>
                                    <Form.Select
                                        value={formData.lecturer_id}
                                        onChange={(e) => setFormData({...formData, lecturer_id: e.target.value})}
                                    >
                                        <option value="">Select Lecturer (Optional)</option>
                                        {lecturers.map(lecturer => (
                                            <option key={lecturer.id} value={lecturer.id}>
                                                {lecturer.full_name} ({lecturer.email})
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={resetForm}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit">
                            {isEditing ? 'Update Class' : 'Save Class'}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Confirm Delete</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedClass && (
                        <div>
                            <p>Are you sure you want to delete this class?</p>
                            <div className="alert alert-danger">
                                <strong>{selectedClass.class_name}</strong>
                            </div>
                            <p className="text-danger">
                                <strong>Warning:</strong> This action cannot be undone and may affect related reports.
                            </p>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={confirmDelete}>
                        Delete Class
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default Classes;