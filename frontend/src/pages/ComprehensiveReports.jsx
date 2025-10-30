import React, { useState, useMemo, useEffect } from 'react';
import { Table, Card, Form, Button, InputGroup, Badge, Row, Col, Spinner, Alert } from 'react-bootstrap';
import axios from 'axios';

const ComprehensiveReports = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [courseFilter, setCourseFilter] = useState('all');

    const [allReports, setAllReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchReportsData();
    }, []);

    const fetchReportsData = async () => {
        try {
            setLoading(true);
            const response = await axios.get('/api/reports');
            const reports = response.data;

            // Transform API data to match component structure
            const transformedReports = reports.map((report, index) => ({
                id: report.id,
                course: report.course_code,
                courseName: report.course_name,
                class: report.class_name,
                lecturer: report.lecturer_name,
                week: report.week_of_reporting,
                date: report.date_of_lecture,
                attendance: `${report.actual_students_present || 0}/${report.total_registered || 0}`,
                rating: '4.5', // Mock rating since not in API
                status: 'Completed', // Mock status since not in API
                venue: report.venue || 'N/A',
                topic: report.topic_taught || 'N/A'
            }));

            setAllReports(transformedReports);
        } catch (error) {
            console.error('Error fetching reports data:', error);
            setError('Failed to load reports data');
            // Fallback to mock data if API fails
            setAllReports([
                { id: 1, course: 'DIWA2110', courseName: 'Web Application Development', class: 'DITY2S1', lecturer: 'Tsekiso Thokoana', week: 6, date: '2024-03-15', attendance: '40/45', rating: '4.5', status: 'Completed', venue: 'MM5', topic: 'React Components' },
                { id: 2, course: 'DIDB2105', courseName: 'Database Management Systems', class: 'DBITY2S1', lecturer: 'Liteboho Molaoa', week: 6, date: '2024-03-14', attendance: '35/38', rating: '4.2', status: 'Reviewed', venue: 'MM5', topic: 'SQL Joins' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const filteredReports = useMemo(() => {
        return allReports.filter(report => {
            const matchesSearch = 
                report.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
                report.courseName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                report.lecturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                report.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
                report.topic.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
            const matchesCourse = courseFilter === 'all' || report.course === courseFilter;
            
            return matchesSearch && matchesStatus && matchesCourse;
        });
    }, [allReports, searchTerm, statusFilter, courseFilter]);

    const getAttendancePercentage = (attendance) => {
        const [present, total] = attendance.split('/').map(Number);
        return Math.round((present / total) * 100);
    };

    const getRatingColor = (rating) => {
        const numRating = parseFloat(rating);
        if (numRating >= 4.5) return 'success';
        if (numRating >= 4.0) return 'primary';
        if (numRating >= 3.5) return 'warning';
        return 'danger';
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'success';
            case 'Reviewed': return 'info';
            case 'Pending': return 'warning';
            default: return 'secondary';
        }
    };

    const uniqueCourses = [...new Set(allReports.map(report => report.course))];

    return (
        <div className="container-fluid mt-4">
            <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <h3>Comprehensive Reports Database</h3>
                    <Badge bg="primary">Total: {filteredReports.length} reports</Badge>
                </Card.Header>
                <Card.Body>
                    {/* Filters */}
                    <Row className="mb-3">
                        <Col md={4}>
                            <InputGroup>
                                <Form.Control
                                    type="text"
                                    placeholder="Search courses, lecturers, classes, topics..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </InputGroup>
                        </Col>
                        <Col md={3}>
                            <Form.Select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option value="all">All Status</option>
                                <option value="Completed">Completed</option>
                                <option value="Reviewed">Reviewed</option>
                                <option value="Pending">Pending</option>
                            </Form.Select>
                        </Col>
                        <Col md={3}>
                            <Form.Select
                                value={courseFilter}
                                onChange={(e) => setCourseFilter(e.target.value)}
                            >
                                <option value="all">All Courses</option>
                                {uniqueCourses.map(course => (
                                    <option key={course} value={course}>{course}</option>
                                ))}
                            </Form.Select>
                        </Col>
                        <Col md={2}>
                            <Button variant="outline-secondary" onClick={() => {
                                setSearchTerm('');
                                setStatusFilter('all');
                                setCourseFilter('all');
                            }}>
                                Clear Filters
                            </Button>
                        </Col>
                    </Row>

                    {/* Statistics */}
                    <Row className="mb-3">
                        <Col>
                            <div className="d-flex gap-3 flex-wrap">
                                <Badge bg="success">Completed: {allReports.filter(r => r.status === 'Completed').length}</Badge>
                                <Badge bg="info">Reviewed: {allReports.filter(r => r.status === 'Reviewed').length}</Badge>
                                <Badge bg="warning">Pending: {allReports.filter(r => r.status === 'Pending').length}</Badge>
                                <Badge bg="primary">Total Courses: {uniqueCourses.length}</Badge>
                                <Badge bg="secondary">Total Lecturers: {[...new Set(allReports.map(r => r.lecturer))].length}</Badge>
                            </div>
                        </Col>
                    </Row>

                    {/* Large Table */}
                    <div className="table-responsive" style={{ maxHeight: '70vh' }}>
                        <Table striped bordered hover size="sm">
                            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 10 }}>
                                <tr>
                                    <th>#</th>
                                    <th>Course Code</th>
                                    <th>Course Name</th>
                                    <th>Class</th>
                                    <th>Lecturer</th>
                                    <th>Week</th>
                                    <th>Date</th>
                                    <th>Attendance</th>
                                    <th>Rate</th>
                                    <th>Venue</th>
                                    <th>Topic</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredReports.map((report, index) => (
                                    <tr key={report.id}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <strong>{report.course}</strong>
                                        </td>
                                        <td>{report.courseName}</td>
                                        <td>{report.class}</td>
                                        <td>{report.lecturer}</td>
                                        <td>Week {report.week}</td>
                                        <td>{report.date}</td>
                                        <td>
                                            <div>{report.attendance}</div>
                                            <div className="progress" style={{ height: '5px', width: '60px' }}>
                                                <div 
                                                    className={`progress-bar ${
                                                        getAttendancePercentage(report.attendance) >= 90 ? 'bg-success' :
                                                        getAttendancePercentage(report.attendance) >= 80 ? 'bg-primary' :
                                                        getAttendancePercentage(report.attendance) >= 70 ? 'bg-warning' : 'bg-danger'
                                                    }`}
                                                    style={{ width: `${getAttendancePercentage(report.attendance)}%` }}
                                                />
                                            </div>
                                            <small className="text-muted">
                                                {getAttendancePercentage(report.attendance)}%
                                            </small>
                                        </td>
                                        <td>
                                            <Badge bg={getRatingColor(report.rating)}>
                                                ⭐ {report.rating}
                                            </Badge>
                                        </td>
                                        <td>{report.venue}</td>
                                        <td>
                                            <small title={report.topic}>
                                                {report.topic.length > 20 ? 
                                                    `${report.topic.substring(0, 20)}...` : report.topic
                                                }
                                            </small>
                                        </td>
                                        <td>
                                            <Badge bg={getStatusColor(report.status)}>
                                                {report.status}
                                            </Badge>
                                        </td>
                                        <td>
                                            <div className="d-flex gap-1">
                                                <Button variant="outline-info" size="sm">
                                                    👁
                                                </Button>
                                                <Button variant="outline-success" size="sm">
                                                    📊
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </div>

                    {filteredReports.length === 0 && (
                        <div className="text-center text-muted py-5">
                            <h5>No reports found matching your criteria</h5>
                            <p>Try adjusting your search or filters</p>
                        </div>
                    )}

                    {/* Pagination/Summary */}
                    <div className="d-flex justify-content-between align-items-center mt-3">
                        <small className="text-muted">
                            Showing {filteredReports.length} of {allReports.length} reports
                        </small>
                        <div>
                            <Button variant="outline-primary" size="sm" className="me-2">
                                Export to Excel
                            </Button>
                            <Button variant="outline-secondary" size="sm">
                                Print Summary
                            </Button>
                        </div>
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
};

export default ComprehensiveReports;