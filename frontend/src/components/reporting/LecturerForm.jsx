import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Alert, Row, Col, Table, Modal } from 'react-bootstrap';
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
    const [reports, setReports] = useState([]);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [reportToDelete, setReportToDelete] = useState(null);
    const [activeTab, setActiveTab] = useState('create'); // 'create', 'view'

    useEffect(() => {
        fetchClasses();
        fetchCourses();
        fetchReports();
    }, []);


    const fetchClasses = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/classes');
            setClasses(response.data);
        } catch (error) {
            setError('Failed to fetch classes');
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/courses');
            setCourses(response.data);
        } catch (error) {
            setError('Failed to fetch courses');
        }
    };

    const fetchReports = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/reports');
            setReports(response.data);
        } catch (error) {
            console.error('Error fetching reports:', error);
            setError('Failed to fetch reports');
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
        try {
            if (editingId) {
                // Update existing report
                await axios.put(`http://localhost:5000/api/reports/${editingId}`, formData);
                setMessage('Report updated successfully!');
            } else {
                // Create new report
                await axios.post('http://localhost:5000/api/reports', formData);
                setMessage('Report submitted successfully!');
            }
            
            resetForm();
            fetchReports(); // Refresh the reports list
            setActiveTab('view'); // Switch to view tab after submission
        } catch (error) {
            setError('Failed to submit report');
        }
    };

    const handleEdit = (report) => {
        setFormData({
            faculty_name: report.faculty_name || 'Faculty of Information Communication Technology',
            class_id: report.class_id,
            week_of_reporting: report.week_of_reporting,
            date_of_lecture: report.date_of_lecture,
            course_id: report.course_id,
            actual_students_present: report.actual_students_present,
            venue: report.venue,
            scheduled_lecture_time: report.scheduled_lecture_time,
            topic_taught: report.topic_taught,
            learning_outcomes: report.learning_outcomes,
            lecturer_recommendations: report.lecturer_recommendations
        });
        setEditingId(report.id);
        setActiveTab('create');
        window.scrollTo(0, 0);
    };

    const handleDeleteClick = (report) => {
        setReportToDelete(report);
        setShowDeleteModal(true);
    };

    const handleDeleteConfirm = async () => {
        try {
            await axios.delete(`http://localhost:5000/api/reports/${reportToDelete.id}`);
            setMessage('Report deleted successfully!');
            fetchReports(); // Refresh the reports list
            setShowDeleteModal(false);
            setReportToDelete(null);
        } catch (error) {
            setError('Failed to delete report');
        }
    };

    const resetForm = () => {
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
        setEditingId(null);
    };

    const cancelEdit = () => {
        resetForm();
        setMessage('');
        setError('');
    };

    const getClassName = (classId) => {
        const classObj = classes.find(cls => cls.id === classId);
        return classObj ? classObj.class_name : 'N/A';
    };

    const getCourseName = (courseId) => {
        const courseObj = courses.find(course => course.id === courseId);
        return courseObj ? `${courseObj.course_code} - ${courseObj.course_name}` : 'N/A';
    };

    return (
        <div className="container mt-4">
            {/* Tabs Navigation */}
            <Card className="mb-4">
                <Card.Header>
                    <div className="d-flex justify-content-between align-items-center">
                        <h3 className="mb-0">Lecturer Reporting System</h3>
                        <div>
                            <Button 
                                variant={activeTab === 'create' ? 'primary' : 'outline-primary'}
                                onClick={() => setActiveTab('create')}
                                className="me-2"
                            >
                                {editingId ? 'Edit Report' : 'Create Report'}
                            </Button>
                            <Button 
                                variant={activeTab === 'view' ? 'primary' : 'outline-primary'}
                                onClick={() => setActiveTab('view')}
                            >
                                View Reports
                            </Button>
                        </div>
                    </div>
                </Card.Header>
            </Card>

            {/* Create/Edit Form */}
            {activeTab === 'create' && (
                <Card>
                    <Card.Header>
                        <div className="d-flex justify-content-between align-items-center">
                            <h4>{editingId ? 'Edit Report' : 'Create New Report'}</h4>
                            {editingId && (
                                <Button variant="outline-secondary" onClick={cancelEdit}>
                                    Cancel Edit
                                </Button>
                            )}
                        </div>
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
                                                    {cls.class_name}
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

                            <div className="d-flex gap-2">
                                <Button variant="primary" type="submit" size="lg">
                                    {editingId ? 'Update Report' : 'Submit Report'}
                                </Button>
                                {editingId && (
                                    <Button variant="outline-secondary" onClick={cancelEdit} size="lg">
                                        Cancel
                                    </Button>
                                )}
                            </div>
                        </Form>
                    </Card.Body>
                </Card>
            )}

            {/* View Reports Table */}
            {activeTab === 'view' && (
                <Card>
                    <Card.Header>
                        <h4>Submitted Reports</h4>
                    </Card.Header>
                    <Card.Body>
                        {message && <Alert variant="success">{message}</Alert>}
                        {error && <Alert variant="danger">{error}</Alert>}
                        
                        {reports.length === 0 ? (
                            <Alert variant="info">No reports submitted yet.</Alert>
                        ) : (
                            <div className="table-responsive">
                                <Table striped bordered hover>
                                    <thead>
                                        <tr>
                                            <th>Week</th>
                                            <th>Date</th>
                                            <th>Class</th>
                                            <th>Course</th>
                                            <th>Students Present</th>
                                            <th>Venue</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {reports.map(report => (
                                            <tr key={report.id}>
                                                <td>Week {report.week_of_reporting}</td>
                                                <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
                                                <td>{getClassName(report.class_id)}</td>
                                                <td>{getCourseName(report.course_id)}</td>
                                                <td>{report.actual_students_present}</td>
                                                <td>{report.venue}</td>
                                                <td>
                                                    <div className="d-flex gap-2">
                                                        <Button 
                                                            variant="outline-primary" 
                                                            size="sm"
                                                            onClick={() => handleEdit(report)}
                                                        >
                                                            Edit
                                                        </Button>
                                                        <Button 
                                                            variant="outline-danger" 
                                                            size="sm"
                                                            onClick={() => handleDeleteClick(report)}
                                                        >
                                                            Delete
                                                        </Button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </div>
                        )}
                    </Card.Body>
                </Card>
            )}

            {/* Delete Confirmation Modal */}
            <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Confirm Delete</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Are you sure you want to delete the report for Week {reportToDelete?.week_of_reporting} - {getCourseName(reportToDelete?.course_id)}?
                    This action cannot be undone.
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={handleDeleteConfirm}>
                        Delete Report
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default ReportForm;