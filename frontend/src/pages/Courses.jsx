import React, { useState, useEffect } from 'react';
import { Table, Form, Button, Card, Modal, Alert, Badge } from 'react-bootstrap';
import axios from 'axios';

const Courses = () => {
    const [courses, setCourses] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [formData, setFormData] = useState({
        course_code: '',
        course_name: ''
    });
    const [selectedCourse, setSelectedCourse] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const API_BASE_URL = 'http://localhost:5000/api';

    // Fetch courses from database
    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${API_BASE_URL}/courses`);
            setCourses(response.data);
        } catch (error) {
            console.error('Error fetching courses:', error);
            setMessage('❌ Failed to fetch courses from database');
            setTimeout(() => setMessage(''), 5000);
        }
        setLoading(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            if (isEditing) {
                // Update existing course
                await axios.put(`${API_BASE_URL}/courses/${selectedCourse.id}`, formData);
                setMessage('✅ Course updated successfully!');
            } else {
                // Add new course
                await axios.post(`${API_BASE_URL}/courses`, formData);
                setMessage('✅ Course added successfully!');
            }
            
            // Refresh courses list
            fetchCourses();
            resetForm();
            
        } catch (error) {
            console.error('Error saving course:', error);
            setMessage('❌ Failed to save course');
        }
        
        setTimeout(() => setMessage(''), 5000);
    };

    const handleEdit = (course) => {
        setSelectedCourse(course);
        setFormData({
            course_code: course.course_code,
            course_name: course.course_name
        });
        setIsEditing(true);
        setShowModal(true);
    };

    const handleDelete = (course) => {
        setSelectedCourse(course);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        try {
            await axios.delete(`${API_BASE_URL}/courses/${selectedCourse.id}`);
            setMessage('🗑️ Course deleted successfully!');
            fetchCourses(); // Refresh list
        } catch (error) {
            console.error('Error deleting course:', error);
            setMessage('❌ Failed to delete course');
        }
        setShowDeleteModal(false);
        setTimeout(() => setMessage(''), 5000);
    };

    const resetForm = () => {
        setFormData({
            course_code: '',
            course_name: ''
        });
        setSelectedCourse(null);
        setIsEditing(false);
        setShowModal(false);
    };

    const handleAddNew = () => {
        resetForm();
        setShowModal(true);
    };

    return (
        <div className="container mt-4">
            {message && <Alert variant={message.includes('❌') ? 'danger' : 'success'}>{message}</Alert>}
            
            <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <div>
                        <h3>Course Management</h3>
                        <Badge bg="secondary" className="ms-2">
                            {courses.length} courses
                        </Badge>
                    </div>
                    <Button variant="primary" onClick={handleAddNew}>
                        + Add New Course
                    </Button>
                </Card.Header>
                <Card.Body>
                    {loading ? (
                        <div className="text-center py-4">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading courses...</span>
                            </div>
                            <p className="mt-2 text-muted">Loading courses from database...</p>
                        </div>
                    ) : (
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Course Code</th>
                                    <th>Course Name</th>
                                    <th>Created Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {courses.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center text-muted py-4">
                                            No courses found. Add your first course!
                                        </td>
                                    </tr>
                                ) : (
                                    courses.map((course, index) => (
                                        <tr key={course.id}>
                                            <td>{index + 1}</td>
                                            <td>
                                                <strong>{course.course_code}</strong>
                                            </td>
                                            <td>{course.course_name}</td>
                                            <td>
                                                {course.created_at ? 
                                                    new Date(course.created_at).toLocaleDateString() : 
                                                    'N/A'
                                                }
                                            </td>
                                            <td>
                                                <div className="d-flex gap-2">
                                                    <Button 
                                                        variant="outline-primary" 
                                                        size="sm"
                                                        onClick={() => handleEdit(course)}
                                                    >
                                                        ✏️ Edit
                                                    </Button>
                                                    <Button 
                                                        variant="outline-danger" 
                                                        size="sm"
                                                        onClick={() => handleDelete(course)}
                                                    >
                                                        🗑️ Delete
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </Table>
                    )}
                </Card.Body>
            </Card>

            {/* Add/Edit Course Modal */}
            <Modal show={showModal} onHide={resetForm}>
                <Modal.Header closeButton>
                    <Modal.Title>
                        {isEditing ? 'Edit Course' : 'Add New Course'}
                    </Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        <Form.Group className="mb-3">
                            <Form.Label>Course Code *</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="e.g., DIWA2110"
                                value={formData.course_code}
                                onChange={(e) => setFormData({...formData, course_code: e.target.value.toUpperCase()})}
                                required
                                maxLength={20}
                            />
                            <Form.Text className="text-muted">
                                Unique course code (will be converted to uppercase)
                            </Form.Text>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Course Name *</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="e.g., Web Application Development"
                                value={formData.course_name}
                                onChange={(e) => setFormData({...formData, course_name: e.target.value})}
                                required
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={resetForm}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit">
                            {isEditing ? 'Update Course' : 'Save Course'}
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
                    {selectedCourse && (
                        <div>
                            <p>Are you sure you want to delete this course?</p>
                            <div className="alert alert-danger">
                                <strong>{selectedCourse.course_code} - {selectedCourse.course_name}</strong>
                            </div>
                            <p className="text-danger">
                                <strong>Warning:</strong> This action cannot be undone and may affect related reports and classes.
                            </p>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={confirmDelete}>
                        Delete Course
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default Courses;