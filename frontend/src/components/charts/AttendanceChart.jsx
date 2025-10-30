import React, { useState, useEffect } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import { Card, Row, Col, Spinner, Alert, Form } from 'react-bootstrap';
import axios from 'axios';

const AttendanceChart = ({ data }) => {
    const [attendanceData, setAttendanceData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [chartType, setChartType] = useState('line'); // 'line' or 'bar'

    useEffect(() => {
        if (data) {
            // If data is passed as prop, use it
            processAttendanceData(data);
        } else {
            // Otherwise fetch from API
            fetchAttendanceData();
        }
    }, [data]);

    const fetchAttendanceData = async () => {
        try {
            setLoading(true);
            const response = await axios.get('/api/reports');
            const reports = response.data;

            // Process attendance data
            const weeklyAttendance = {};
            const courseAttendance = {};

            reports.forEach(report => {
                const week = `Week ${report.week_of_reporting}`;
                const course = report.course_code;

                // Weekly attendance
                if (!weeklyAttendance[week]) {
                    weeklyAttendance[week] = { totalPresent: 0, totalRegistered: 0, count: 0 };
                }
                weeklyAttendance[week].totalPresent += report.actual_students_present || 0;
                weeklyAttendance[week].totalRegistered += report.total_registered || 0;
                weeklyAttendance[week].count += 1;

                // Course attendance
                if (!courseAttendance[course]) {
                    courseAttendance[course] = { totalPresent: 0, totalRegistered: 0, count: 0 };
                }
                courseAttendance[course].totalPresent += report.actual_students_present || 0;
                courseAttendance[course].totalRegistered += report.total_registered || 0;
                courseAttendance[course].count += 1;
            });

            // Calculate percentages
            const weeklyLabels = Object.keys(weeklyAttendance).sort();
            const weeklyPercentages = weeklyLabels.map(week => {
                const stats = weeklyAttendance[week];
                return stats.totalRegistered > 0 ? (stats.totalPresent / stats.totalRegistered) * 100 : 0;
            });

            const courseLabels = Object.keys(courseAttendance);
            const coursePercentages = courseLabels.map(course => {
                const stats = courseAttendance[course];
                return stats.totalRegistered > 0 ? (stats.totalPresent / stats.totalRegistered) * 100 : 0;
            });

            setAttendanceData({
                weekly: {
                    labels: weeklyLabels,
                    percentages: weeklyPercentages
                },
                course: {
                    labels: courseLabels,
                    percentages: coursePercentages
                }
            });
        } catch (error) {
            console.error('Error fetching attendance data:', error);
            setError('Failed to load attendance data');
        } finally {
            setLoading(false);
        }
    };

    const processAttendanceData = (data) => {
        // If data is passed as prop, process it
        setAttendanceData({
            weekly: {
                labels: data.labels || [],
                percentages: data.values || []
            },
            course: {
                labels: data.labels || [],
                percentages: data.values || []
            }
        });
        setLoading(false);
    };

    if (loading) {
        return (
            <Card>
                <Card.Body className="text-center">
                    <Spinner animation="border" />
                    <p>Loading attendance chart...</p>
                </Card.Body>
            </Card>
        );
    }

    if (error) {
        return (
            <Card>
                <Card.Body>
                    <Alert variant="danger">{error}</Alert>
                </Card.Body>
            </Card>
        );
    }

    if (!attendanceData) {
        return (
            <Card>
                <Card.Body>
                    <Alert variant="info">No attendance data available</Alert>
                </Card.Body>
            </Card>
        );
    }

    const weeklyChartData = {
        labels: attendanceData.weekly.labels,
        datasets: [{
            label: 'Weekly Attendance %',
            data: attendanceData.weekly.percentages,
            borderColor: 'rgba(75, 192, 192, 1)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            tension: 0.3,
            fill: true
        }]
    };

    const courseChartData = {
        labels: attendanceData.course.labels,
        datasets: [{
            label: 'Course Attendance %',
            data: attendanceData.course.percentages,
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                title: {
                    display: true,
                    text: 'Attendance Percentage (%)'
                }
            }
        }
    };

    const ChartComponent = chartType === 'line' ? Line : Bar;

    return (
        <div>
            <Row className="mb-3">
                <Col md={6}>
                    <Form.Group>
                        <Form.Label>Chart Type</Form.Label>
                        <Form.Select
                            value={chartType}
                            onChange={(e) => setChartType(e.target.value)}
                        >
                            <option value="line">Line Chart</option>
                            <option value="bar">Bar Chart</option>
                        </Form.Select>
                    </Form.Group>
                </Col>
            </Row>

            <Row>
                <Col md={6} className="mb-4">
                    <Card>
                        <Card.Header>
                            <h6>Weekly Attendance Trends</h6>
                        </Card.Header>
                        <Card.Body>
                            <div style={{ height: '300px' }}>
                                <ChartComponent data={weeklyChartData} options={chartOptions} />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6} className="mb-4">
                    <Card>
                        <Card.Header>
                            <h6>Course Attendance Overview</h6>
                        </Card.Header>
                        <Card.Body>
                            <div style={{ height: '300px' }}>
                                <Bar data={courseChartData} options={chartOptions} />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default AttendanceChart;
