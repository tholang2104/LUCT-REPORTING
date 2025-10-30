import React from 'react';
import { Card, Row, Col, Container, Alert } from 'react-bootstrap';

const Dashboard = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const getDashboardStats = () => {
        switch (user.role) {
            case 'lecturer':
                return {
                    title: 'Lecturer Dashboard',
                    stats: [
                        { title: 'Total Reports', value: '12', color: 'primary' },
                        { title: 'This Week', value: '1', color: 'success' },
                        { title: 'Classes', value: '4', color: 'info' },
                        { title: 'Average Attendance', value: '85%', color: 'warning' }
                    ]
                };
            case 'student':
                return {
                    title: 'Student Dashboard',
                    stats: [
                        { title: 'Enrolled Courses', value: '6', color: 'primary' },
                        { title: 'Classes This Week', value: '8', color: 'success' },
                        { title: 'Pending Ratings', value: '2', color: 'info' }
                    ]
                };
            case 'principal_lecturer':
                return {
                    title: 'Principal Lecturer Dashboard',
                    stats: [
                        { title: 'Courses Under Review', value: '8', color: 'primary' },
                        { title: 'Pending Feedback', value: '3', color: 'warning' },
                        { title: 'Total Lecturers', value: '15', color: 'info' }
                    ]
                };
            case 'program_leader':
                return {
                    title: 'Program Leader Dashboard',
                    stats: [
                        { title: 'Total Courses', value: '25', color: 'primary' },
                        { title: 'Active Lecturers', value: '18', color: 'success' },
                        { title: 'Programs', value: '3', color: 'info' }
                    ]
                };
            default:
                return { title: 'Dashboard', stats: [] };
        }
    };

    const dashboard = getDashboardStats();

    return (
        <Container className="mt-4">
            <div className="mb-4">
                <h2>LUCT {user.name}</h2>
                <p className="text-muted">{dashboard.title}</p>
            </div>

            {!user.token && (
                <Alert variant="warning">
                    Please log in to access the full features of the system.
                </Alert>
            )}

            <Row>
                {dashboard.stats.map((stat, index) => (
                    <Col md={3} key={index} className="mb-3">
                        <Card className={`border-${stat.color} h-100`}>
                            <Card.Body>
                                <div className="text-muted small">{stat.title}</div>
                                <h3 className={`text-${stat.color}`}>{stat.value}</h3>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Row className="mt-4">
                <Col md={8}>
                    <Card>
                        <Card.Header>
                            <h5 className="mb-0">Recent Activity</h5>
                        </Card.Header>
                        <Card.Body>
                            <p>Welcome to the LUCT Faculty Reporting System. This system helps manage course reports, attendance, and academic monitoring.</p>
                            <ul>
                                <li>Lecturers can submit class reports and monitor attendance</li>
                                <li>Students can view reports and provide ratings</li>
                                <li>Principal Lecturers can review reports and provide feedback</li>
                                <li>Program Leaders can manage courses and view overall reports</li>
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4}>
                    <Card>
                        <Card.Header>
                            <h5 className="mb-0">Quick Actions</h5>
                        </Card.Header>
                        <Card.Body>
                            {user.role === 'lecturer' && (
                                <div className="d-grid gap-2">
                                    <a href="/report-form" className="btn btn-primary">Submit New Report</a>
                                    <a href="/reports" className="btn btn-outline-secondary">View My Reports</a>
                                </div>
                            )}
                            {user.role === 'student' && (
                                <div className="d-grid gap-2">
                                    <a href="/reports" className="btn btn-primary">View Course Reports</a>
                                </div>
                            )}
                            {user.role === 'principal_lecturer' && (
                                <div className="d-grid gap-2">
                                    <a href="/reports" className="btn btn-primary">Review Reports</a>
                                </div>
                            )}
                            {user.role === 'program_leader' && (
                                <div className="d-grid gap-2">
                                    <a href="/courses" className="btn btn-primary">Manage Courses</a>
                                    <a href="/reports" className="btn btn-outline-secondary">View Reports</a>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Dashboard;
