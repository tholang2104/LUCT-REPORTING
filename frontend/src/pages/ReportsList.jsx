import React, { useState, useEffect } from 'react';
import { Table, Form, Button, Card, InputGroup, Badge, Modal, Alert, Tabs, Tab } from 'react-bootstrap';

const ReportsList = () => {
    const [reports, setReports] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredReports, setFilteredReports] = useState([]);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedReport, setSelectedReport] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [message, setMessage] = useState('');

    // Mock data for demonstration
    const mockReports = [
        {
            id: 1,
            week_of_reporting: 6,
            date_of_lecture: '2024-03-15',
            course_code: 'DIWA2110',
            course_name: 'Web Application Development',
            lecturer_name: 'Sir Tsekiso Thokoana',
            class_name: 'DITY2S1',
            actual_students_present: 40,
            total_registered_students: 45,
            topic_taught: 'React Components and Props',
            venue: 'MM5',
            status: 'submitted'
        },
        {
            id: 2,
            week_of_reporting: 6,
            date_of_lecture: '2024-03-14',
            course_code: 'DIDB2105',
            course_name: 'Database Management Systems',
            lecturer_name: 'Sir Liteboho Molaoa',
            class_name: 'DITY2S1',
            actual_students_present: 35,
            total_registered_students: 38,
            topic_taught: 'SQL Queries and Joins',
            venue: 'MM5',
            status: 'reviewed'
        },
        {
            id: 3,
            week_of_reporting: 5,
            date_of_lecture: '2024-03-08',
            course_code: 'DIPS2102',
            course_name: 'Programming Fundamentals',
            lecturer_name: 'Sir Mpho Takalimane',
            class_name: 'DITY2S1',
            actual_students_present: 42,
            total_registered_students: 42,
            topic_taught: 'Object-Oriented Programming',
            venue: 'MM 7',
            status: 'pending'
        }
    ];

    useEffect(() => {
        setReports(mockReports);
        setFilteredReports(mockReports);
    }, []);

    useEffect(() => {
        const filtered = reports.filter(report =>
            report.course_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            report.course_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
            report.lecturer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            report.class_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            report.topic_taught.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredReports(filtered);
    }, [searchTerm, reports]);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleExport = () => {
        // Simulate Excel export
        alert('Export functionality would generate Excel file here!');
        console.log('Exporting reports:', filteredReports);
    };

    const getStatusVariant = (status) => {
        switch (status) {
            case 'submitted': return 'primary';
            case 'reviewed': return 'success';
            case 'pending': return 'warning';
            default: return 'secondary';
        }
    };

    // Edit Functions
    const handleEdit = (report) => {
        setSelectedReport(report);
        setEditForm({ ...report });
        setShowEditModal(true);
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        
        // Update the report in the state
        const updatedReports = reports.map(report =>
            report.id === selectedReport.id ? { ...editForm } : report
        );
        
        setReports(updatedReports);
        setShowEditModal(false);
        setMessage('✅ Report updated successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    const handleEditChange = (field, value) => {
        setEditForm(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Delete Functions
    const handleDelete = (report) => {
        setSelectedReport(report);
        setShowDeleteModal(true);
    };

    const confirmDelete = () => {
        const updatedReports = reports.filter(report => report.id !== selectedReport.id);
        setReports(updatedReports);
        setShowDeleteModal(false);
        setMessage('🗑️ Report deleted successfully!');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="container mt-4">
            {message && <Alert variant="success">{message}</Alert>}

            <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <h3>Reports Management</h3>
                    <Button variant="success" onClick={handleExport}>
                        Export to Excel
                    </Button>
                </Card.Header>
                <Card.Body>
                    <Tabs defaultActiveKey="view" id="reports-tabs" className="mb-3">
                        {/* View Reports Tab */}
                        <Tab eventKey="view" title="📋 View Reports">
                            <Form.Group className="mb-3">
                                <InputGroup>
                                    <Form.Control
                                        type="text"
                                        placeholder="Search by course, lecturer, class, or topic..."
                                        value={searchTerm}
                                        onChange={handleSearch}
                                    />
                                    <Button variant="outline-secondary">
                                        Search
                                    </Button>
                                </InputGroup>
                            </Form.Group>

                            <Table striped bordered hover responsive>
                                <thead>
                                    <tr>
                                        <th>Week</th>
                                        <th>Date</th>
                                        <th>Course</th>
                                        <th>Lecturer</th>
                                        <th>Class</th>
                                        <th>Attendance</th>
                                        <th>Venue</th>
                                        <th>Topic</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredReports.map(report => (
                                        <tr key={report.id}>
                                            <td>Week {report.week_of_reporting}</td>
                                            <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
                                            <td>
                                                <div><strong>{report.course_code}</strong></div>
                                                <small>{report.course_name}</small>
                                            </td>
                                            <td>{report.lecturer_name}</td>
                                            <td>{report.class_name}</td>
                                            <td>
                                                {report.actual_students_present}/
                                                {report.total_registered_students}
                                                <br />
                                                <small className="text-muted">
                                                    ({Math.round((report.actual_students_present / report.total_registered_students) * 100)}%)
                                                </small>
                                            </td>
                                            <td>{report.venue}</td>
                                            <td>
                                                <div
                                                    style={{
                                                        maxWidth: '200px',
                                                        overflow: 'hidden',
                                                        textOverflow: 'ellipsis',
                                                        whiteSpace: 'nowrap'
                                                    }}
                                                    title={report.topic_taught}
                                                >
                                                    {report.topic_taught}
                                                </div>
                                            </td>
                                            <td>
                                                <Badge bg={getStatusVariant(report.status)}>
                                                    {report.status}
                                                </Badge>
                                            </td>
                                            <td>
                                                <div className="d-flex gap-1">
                                                    <Button variant="outline-info" size="sm">
                                                        View
                                                    </Button>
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
                                                        onClick={() => handleDelete(report)}
                                                    >
                                                        Delete
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>

                            {filteredReports.length === 0 && (
                                <div className="text-center text-muted py-4">
                                    No reports found matching your search criteria.
                                </div>
                            )}
                        </Tab>

                        {/* Edit Reports Tab */}
                        <Tab eventKey="edit" title="✏️ Edit Reports">
                            <div className="mb-3">
                                <h5>Select a Report to Edit</h5>
                                <p className="text-muted">Choose a report from the list below to edit its details.</p>
                            </div>

                            <Form.Group className="mb-3">
                                <InputGroup>
                                    <Form.Control
                                        type="text"
                                        placeholder="Search reports to edit..."
                                        value={searchTerm}
                                        onChange={handleSearch}
                                    />
                                    <Button variant="outline-secondary">
                                        Search
                                    </Button>
                                </InputGroup>
                            </Form.Group>

                            <Table striped bordered hover responsive>
                                <thead>
                                    <tr>
                                        <th>Week</th>
                                        <th>Date</th>
                                        <th>Course</th>
                                        <th>Lecturer</th>
                                        <th>Class</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredReports.map(report => (
                                        <tr key={report.id}>
                                            <td>Week {report.week_of_reporting}</td>
                                            <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
                                            <td>
                                                <div><strong>{report.course_code}</strong></div>
                                                <small>{report.course_name}</small>
                                            </td>
                                            <td>{report.lecturer_name}</td>
                                            <td>{report.class_name}</td>
                                            <td>
                                                <Badge bg={getStatusVariant(report.status)}>
                                                    {report.status}
                                                </Badge>
                                            </td>
                                            <td>
                                                <Button
                                                    variant="primary"
                                                    size="sm"
                                                    onClick={() => handleEdit(report)}
                                                >
                                                    Edit Report
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>

                            {filteredReports.length === 0 && (
                                <div className="text-center text-muted py-4">
                                    No reports found to edit.
                                </div>
                            )}
                        </Tab>

                        {/* Delete Reports Tab */}
                        <Tab eventKey="delete" title="🗑️ Delete Reports">
                            <div className="mb-3">
                                <Alert variant="warning">
                                    <strong>⚠️ Warning:</strong> Deleting reports is permanent and cannot be undone.
                                    Please review carefully before deleting.
                                </Alert>
                            </div>

                            <Form.Group className="mb-3">
                                <InputGroup>
                                    <Form.Control
                                        type="text"
                                        placeholder="Search reports to delete..."
                                        value={searchTerm}
                                        onChange={handleSearch}
                                    />
                                    <Button variant="outline-secondary">
                                        Search
                                    </Button>
                                </InputGroup>
                            </Form.Group>

                            <Table striped bordered hover responsive>
                                <thead>
                                    <tr>
                                        <th>Week</th>
                                        <th>Date</th>
                                        <th>Course</th>
                                        <th>Lecturer</th>
                                        <th>Class</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredReports.map(report => (
                                        <tr key={report.id}>
                                            <td>Week {report.week_of_reporting}</td>
                                            <td>{new Date(report.date_of_lecture).toLocaleDateString()}</td>
                                            <td>
                                                <div><strong>{report.course_code}</strong></div>
                                                <small>{report.course_name}</small>
                                            </td>
                                            <td>{report.lecturer_name}</td>
                                            <td>{report.class_name}</td>
                                            <td>
                                                <Badge bg={getStatusVariant(report.status)}>
                                                    {report.status}
                                                </Badge>
                                            </td>
                                            <td>
                                                <Button
                                                    variant="danger"
                                                    size="sm"
                                                    onClick={() => handleDelete(report)}
                                                >
                                                    Delete Report
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>

                            {filteredReports.length === 0 && (
                                <div className="text-center text-muted py-4">
                                    No reports found to delete.
                                </div>
                            )}
                        </Tab>
                    </Tabs>
                </Card.Body>
            </Card>

            {/* Edit Modal */}
            <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>Edit Report</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleEditSubmit}>
                    <Modal.Body>
                        {selectedReport && (
                            <div className="row">
                                <div className="col-md-6">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Week of Reporting</Form.Label>
                                        <Form.Control
                                            type="number"
                                            value={editForm.week_of_reporting || ''}
                                            onChange={(e) => handleEditChange('week_of_reporting', parseInt(e.target.value))}
                                            min="1"
                                            max="52"
                                        />
                                    </Form.Group>
                                </div>
                                <div className="col-md-6">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Date of Lecture</Form.Label>
                                        <Form.Control
                                            type="date"
                                            value={editForm.date_of_lecture || ''}
                                            onChange={(e) => handleEditChange('date_of_lecture', e.target.value)}
                                        />
                                    </Form.Group>
                                </div>
                                <div className="col-md-6">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Course Code</Form.Label>
                                        <Form.Control
                                            type="text"
                                            value={editForm.course_code || ''}
                                            onChange={(e) => handleEditChange('course_code', e.target.value)}
                                        />
                                    </Form.Group>
                                </div>
                                <div className="col-md-6">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Course Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            value={editForm.course_name || ''}
                                            onChange={(e) => handleEditChange('course_name', e.target.value)}
                                        />
                                    </Form.Group>
                                </div>
                                <div className="col-md-6">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Lecturer Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            value={editForm.lecturer_name || ''}
                                            onChange={(e) => handleEditChange('lecturer_name', e.target.value)}
                                        />
                                    </Form.Group>
                                </div>
                                <div className="col-md-6">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Class Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            value={editForm.class_name || ''}
                                            onChange={(e) => handleEditChange('class_name', e.target.value)}
                                        />
                                    </Form.Group>
                                </div>
                                <div className="col-md-6">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Students Present</Form.Label>
                                        <Form.Control
                                            type="number"
                                            value={editForm.actual_students_present || ''}
                                            onChange={(e) => handleEditChange('actual_students_present', parseInt(e.target.value))}
                                            min="0"
                                        />
                                    </Form.Group>
                                </div>
                                <div className="col-md-6">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Total Students</Form.Label>
                                        <Form.Control
                                            type="number"
                                            value={editForm.total_registered_students || ''}
                                            onChange={(e) => handleEditChange('total_registered_students', parseInt(e.target.value))}
                                            min="0"
                                        />
                                    </Form.Group>
                                </div>
                                <div className="col-md-6">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Venue</Form.Label>
                                        <Form.Control
                                            type="text"
                                            value={editForm.venue || ''}
                                            onChange={(e) => handleEditChange('venue', e.target.value)}
                                        />
                                    </Form.Group>
                                </div>
                                <div className="col-md-6">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Status</Form.Label>
                                        <Form.Select
                                            value={editForm.status || ''}
                                            onChange={(e) => handleEditChange('status', e.target.value)}
                                        >
                                            <option value="pending">Pending</option>
                                            <option value="submitted">Submitted</option>
                                            <option value="reviewed">Reviewed</option>
                                        </Form.Select>
                                    </Form.Group>
                                </div>
                                <div className="col-12">
                                    <Form.Group className="mb-3">
                                        <Form.Label>Topic Taught</Form.Label>
                                        <Form.Control
                                            as="textarea"
                                            rows={3}
                                            value={editForm.topic_taught || ''}
                                            onChange={(e) => handleEditChange('topic_taught', e.target.value)}
                                        />
                                    </Form.Group>
                                </div>
                            </div>
                        )}
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowEditModal(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit">
                            Save Changes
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
                    {selectedReport && (
                        <div>
                            <p>Are you sure you want to delete this report?</p>
                            <div className="alert alert-warning">
                                <strong>{selectedReport.course_code} - {selectedReport.course_name}</strong><br />
                                <small>Date: {selectedReport.date_of_lecture} | Week: {selectedReport.week_of_reporting}</small>
                            </div>
                            <p className="text-danger">
                                <strong>This action cannot be undone.</strong>
                            </p>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={confirmDelete}>
                        Delete Report
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default ReportsList;