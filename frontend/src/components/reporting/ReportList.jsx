import React, { useState, useEffect } from 'react';
import { Table, Form, Button, Card, InputGroup, Modal, Alert, Row, Col } from 'react-bootstrap';
import axios from 'axios';

const ReportsList = () => {
    const [reports, setReports] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedReport, setSelectedReport] = useState(null);
    const [editFormData, setEditFormData] = useState({});
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [classes, setClasses] = useState([]);
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        fetchReports();
        fetchClasses();
        fetchCourses();
    }, []);

    const fetchReports = async (search = '') => {
        setLoading(true);
        try {
            const response = await axios.get(`/api/reports?q=${search}`);
            setReports(response.data);
        } catch (error) {
            console.error('Error fetching reports:', error);
            setError('Failed to fetch reports');
        }
        setLoading(false);
    };

    const fetchClasses = async () => {
        try {
            const response = await axios.get('/api/classes');
            setClasses(response.data);
        } catch (error) {
            console.error('Error fetching classes:', error);
        }
    };

    const fetchCourses = async () => {
        try {
            const response = await axios.get('/api/courses');
            setCourses(response.data);
        } catch (error) {
            console.error('Error fetching courses:', error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchReports(searchTerm);
    };

    const handleExport = async () => {
        try {
            const response = await axios.get('/api/reports/export', {
                responseType: 'blob'
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'reports.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error exporting reports:', error);
            setError('Failed to export reports');
        }
    };

    const handleEdit = (report) => {
        setSelectedReport(report);
        setEditFormData({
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
        setShowEditModal(true);
        setMessage('');
        setError('');
    };

    const handleDelete = (report) => {
        setSelectedReport(report);
        setShowDeleteModal(true);
        setMessage('');
        setError('');
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`/api/reports/${selectedReport.id}`, editFormData);
            setMessage('Report updated successfully!');
            setShowEditModal(false);
            fetchReports(searchTerm); // Refresh the list
        } catch (error) {
            console.error('Error updating report:', error);
            setError('Failed to update report');
        }
    };

    const handleDeleteConfirm = async () => {
        try {
            await axios.delete(`/api/reports/${selectedReport.id}`);
            setMessage('Report deleted successfully!');
            setShowDeleteModal(false);
            fetchReports(searchTerm); // Refresh the list
        } catch (error) {
            console.error('Error deleting report:', error);
            setError('Failed to delete report');
        }
    };

    const handleEditChange = (e) => {
        setEditFormData({
            ...editFormData,
            [e.target.name]: e.target.value
        });
    };

    const handleView = (report) => {
        setSelectedReport(report);
        setEditFormData({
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
        setShowEditModal(true);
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
            <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <h3>Reports Management</h3>
                    <Button variant="success" onClick={handleExport}>
                        Export to Excel
                    </Button>
                </Card.Header>
                <Card.Body>
                    {message && <Alert variant="success">{message}</Alert>}
                    {error && <Alert variant="danger">{error}</Alert>}

                    <Form onSubmit={handleSearch} className="mb-3">
                        <InputGroup>
                            <Form.Control
                                type="text"
                                placeholder="Search by course, lecturer, class, or topic..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <Button variant="primary" type="submit">
                                Search
                            </Button>
                            <Button 
                                variant="outline-secondary" 
                                onClick={() => {
                                    setSearchTerm('');
                                    fetchReports();
                                }}
                            >
                                Clear
                            </Button>
                        </InputGroup>
                    </Form>

                    {loading ? (
                        <div className="text-center">Loading reports...</div>
                    ) : (
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>Week</th>
                                    <th>Date</th>
                                    <th>Course</th>
                                    <th>Lecturer</th>
                                    <th>Class</th>
                                    <th>Students Present</th>
                                    <th>Topic</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {reports.length === 0 ? (
                                    <tr>
                                        <td colSpan="8" className="text-center">
                                            No reports found
                                        </td>
                                    </tr>
                                ) : (
                                    reports.map(report => (
                                        <tr key={report.id}>
                                            <td>{report.week_of_reporting}</td>
                                            <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
                                            <td>{report.course_code} - {report.course_name}</td>
                                            <td>{report.lecturer_name}</td>
                                            <td>{report.class_name}</td>
                                            <td>{report.actual_students_present}/{report.total_registered_students}</td>
                                            <td title={report.topic_taught}>
                                                {report.topic_taught.substring(0, 50)}...
                                            </td>
                                            <td>
                                                <div className="d-flex gap-1">
                                                    <Button 
                                                        variant="info" 
                                                        size="sm"
                                                        onClick={() => handleView(report)}
                                                    >
                                                        View
                                                    </Button>
                                                    <Button 
                                                        variant="warning" 
                                                        size="sm"
                                                        onClick={() => handleEdit(report)}
                                                    >
                                                        Edit
                                                    </Button>
                                                    <Button 
                                                        variant="danger" 
                                                        size="sm"
                                                        onClick={() => handleDelete(report)}
                                                    >
                                                        Delete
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

            {/* Edit/View Modal */}
            <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>
                        {selectedReport ? `Viewing Report - Week ${selectedReport.week_of_reporting}` : 'Edit Report'}
                    </Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleEditSubmit}>
                    <Modal.Body>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Class Name</Form.Label>
                                    <Form.Select
                                        name="class_id"
                                        value={editFormData.class_id || ''}
                                        onChange={handleEditChange}
                                        required
                                        disabled={true} // View mode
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
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Week of Reporting</Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="week_of_reporting"
                                        value={editFormData.week_of_reporting || ''}
                                        onChange={handleEditChange}
                                        min="1"
                                        max="52"
                                        required
                                        disabled={true} // View mode
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Date of Lecture</Form.Label>
                                    <Form.Control
                                        type="date"
                                        name="date_of_lecture"
                                        value={editFormData.date_of_lecture || ''}
                                        onChange={handleEditChange}
                                        required
                                        disabled={true} // View mode
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Course</Form.Label>
                                    <Form.Select
                                        name="course_id"
                                        value={editFormData.course_id || ''}
                                        onChange={handleEditChange}
                                        required
                                        disabled={true} // View mode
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
                                        value={editFormData.actual_students_present || ''}
                                        onChange={handleEditChange}
                                        min="0"
                                        required
                                        disabled={true} // View mode
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Venue</Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="venue"
                                        value={editFormData.venue || ''}
                                        onChange={handleEditChange}
                                        required
                                        disabled={true} // View mode
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={4}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Scheduled Lecture Time</Form.Label>
                                    <Form.Control
                                        type="time"
                                        name="scheduled_lecture_time"
                                        value={editFormData.scheduled_lecture_time || ''}
                                        onChange={handleEditChange}
                                        required
                                        disabled={true} // View mode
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
                                value={editFormData.topic_taught || ''}
                                onChange={handleEditChange}
                                required
                                disabled={true} // View mode
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Learning Outcomes</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                name="learning_outcomes"
                                value={editFormData.learning_outcomes || ''}
                                onChange={handleEditChange}
                                required
                                disabled={true} // View mode
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Lecturer's Recommendations</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={3}
                                name="lecturer_recommendations"
                                value={editFormData.lecturer_recommendations || ''}
                                onChange={handleEditChange}
                                disabled={true} // View mode
                            />
                        </Form.Group>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowEditModal(false)}>
                            Close
                        </Button>
                        {/* Remove Edit button since we're in view-only mode */}
                    </Modal.Footer>
                </Form>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Confirm Delete</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Are you sure you want to delete the report for Week {selectedReport?.week_of_reporting} - {selectedReport?.course_code}?
                    <br />
                    <strong>This action cannot be undone.</strong>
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

export default ReportsList;