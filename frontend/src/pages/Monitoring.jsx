import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Row, Col, ProgressBar } from 'react-bootstrap';

const Monitoring = () => {
    const [stats, setStats] = useState({});
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    useEffect(() => {
        // Mock monitoring data based on user role
        const mockStats = {
            student: {
                title: "Student Monitoring",
                stats: [
                    { label: "Courses Enrolled", value: 6, total: 6 },
                    { label: "Classes Attended", value: 45, total: 48 },
                    { label: "Ratings Submitted", value: 8, total: 12 }
                ]
            },
            lecturer: {
                title: "Lecturer Performance Monitoring",
                stats: [
                    { label: "Reports Submitted", value: 12, total: 12 },
                    { label: "Average Attendance", value: 85, total: 100 },
                    { label: "Student Ratings", value: 4.3, total: 5 }
                ]
            },
            principal_lecturer: {
                title: "PRL Academic Monitoring",
                stats: [
                    { label: "Courses Under Supervision", value: 8, total: 8 },
                    { label: "Lecturers Monitored", value: 15, total: 15 },
                    { label: "Reports Reviewed", value: 25, total: 30 },
                    { label: "Average Student Rating", value: 4.2, total: 5 }
                ]
            },
            program_leader: {
                title: "Program Leader Monitoring",
                stats: [
                    { label: "Total Courses", value: 25, total: 25 },
                    { label: "Active Lecturers", value: 18, total: 20 },
                    { label: "Programs Managed", value: 3, total: 3 },
                    { label: "Overall Performance", value: 88, total: 100 }
                ]
            }
        };

        setStats(mockStats[user.role] || mockStats.student);
    }, [user.role]);

    const getProgressVariant = (percentage) => {
        if (percentage >= 80) return 'success';
        if (percentage >= 60) return 'warning';
        return 'danger';
    };

    return (
        <div className="container-fluid mt-4">
            <Card>
                <Card.Header>
                    <h3>📈 {stats.title}</h3>
                </Card.Header>
                <Card.Body>
                    {/* Statistics Cards */}
                    <Row className="mb-4">
                        {stats.stats?.map((stat, index) => {
                            const percentage = (stat.value / stat.total) * 100;
                            return (
                                <Col md={6} lg={3} key={index} className="mb-3">
                                    <Card className="h-100">
                                        <Card.Body>
                                            <h6 className="card-title">{stat.label}</h6>
                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                                <h4 className="mb-0">{stat.value}</h4>
                                                <Badge bg="secondary">/ {stat.total}</Badge>
                                            </div>
                                            <ProgressBar 
                                                variant={getProgressVariant(percentage)}
                                                now={percentage}
                                                label={`${Math.round(percentage)}%`}
                                            />
                                        </Card.Body>
                                    </Card>
                                </Col>
                            );
                        })}
                    </Row>

                    {/* Recent Activity Table */}
                    <Card>
                        <Card.Header>
                            <h5>Recent Activity</h5>
                        </Card.Header>
                        <Card.Body>
                            <Table striped bordered hover>
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Activity</th>
                                        <th>User</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>2024-03-15</td>
                                        <td>Report submitted for DIWA2110</td>
                                        <td>Sir Tsekiso Thokoana</td>
                                        <td><Badge bg="success">Completed</Badge></td>
                                    </tr>
                                    <tr>
                                        <td>2024-03-14</td>
                                        <td>Student rating submitted</td>
                                        <td>DIT Year 2 Student</td>
                                        <td><Badge bg="info">Rated</Badge></td>
                                    </tr>
                                    <tr>
                                        <td>2024-03-13</td>
                                        <td>PRL feedback provided</td>
                                        <td>Principal Lecturer</td>
                                        <td><Badge bg="primary">Reviewed</Badge></td>
                                    </tr>
                                    <tr>
                                        <td>2024-03-12</td>
                                        <td>New course assigned</td>
                                        <td>Program Leader</td>
                                        <td><Badge bg="warning">Pending</Badge></td>
                                    </tr>
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Card.Body>
            </Card>
        </div>
    );
};

export default Monitoring;