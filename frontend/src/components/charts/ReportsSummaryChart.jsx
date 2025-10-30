import React, { useState, useEffect } from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import { Card, Row, Col, Spinner, Alert } from 'react-bootstrap';
import axios from 'axios';

const ReportsSummaryChart = () => {
    const [summaryData, setSummaryData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchSummaryData();
    }, []);

    const fetchSummaryData = async () => {
        try {
            setLoading(true);
            const response = await axios.get('/api/reports');
            const reports = response.data;

            // Process data for charts
            const courseStats = {};
            const lecturerStats = {};
            const weeklyStats = {};

            reports.forEach(report => {
                // Course statistics
                const courseKey = `${report.course_code} - ${report.course_name}`;
                if (!courseStats[courseKey]) {
                    courseStats[courseKey] = { count: 0, totalAttendance: 0, totalStudents: 0 };
                }
                courseStats[courseKey].count += 1;
                courseStats[courseKey].totalAttendance += report.actual_students_present || 0;
                courseStats[courseKey].totalStudents += report.total_registered || 0;

                // Lecturer statistics
                if (!lecturerStats[report.lecturer_name]) {
                    lecturerStats[report.lecturer_name] = 0;
                }
                lecturerStats[report.lecturer_name] += 1;

                // Weekly statistics
                const week = `Week ${report.week_of_reporting}`;
                if (!weeklyStats[week]) {
                    weeklyStats[week] = 0;
                }
                weeklyStats[week] += 1;
            });

            setSummaryData({
                courseStats,
                lecturerStats,
                weeklyStats,
                totalReports: reports.length
            });
        } catch (error) {
            console.error('Error fetching summary data:', error);
            setError('Failed to load summary data');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <Card>
                <Card.Body className="text-center">
                    <Spinner animation="border" />
                    <p>Loading summary charts...</p>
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

    if (!summaryData) {
        return (
            <Card>
                <Card.Body>
                    <Alert variant="info">No data available for charts</Alert>
                </Card.Body>
            </Card>
        );
    }

    // Prepare chart data
    const courseLabels = Object.keys(summaryData.courseStats);
    const courseCounts = courseLabels.map(label => summaryData.courseStats[label].count);

    const lecturerLabels = Object.keys(summaryData.lecturerStats);
    const lecturerCounts = lecturerLabels.map(label => summaryData.lecturerStats[label]);

    const weeklyLabels = Object.keys(summaryData.weeklyStats);
    const weeklyCounts = weeklyLabels.map(label => summaryData.weeklyStats[label]);

    const courseChartData = {
        labels: courseLabels,
        datasets: [{
            label: 'Reports per Course',
            data: courseCounts,
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
        }]
    };

    const lecturerChartData = {
        labels: lecturerLabels,
        datasets: [{
            label: 'Reports per Lecturer',
            data: lecturerCounts,
            backgroundColor: [
                'rgba(255, 99, 132, 0.6)',
                'rgba(54, 162, 235, 0.6)',
                'rgba(255, 205, 86, 0.6)',
                'rgba(75, 192, 192, 0.6)',
                'rgba(153, 102, 255, 0.6)'
            ],
            borderWidth: 1
        }]
    };

    const weeklyChartData = {
        labels: weeklyLabels,
        datasets: [{
            label: 'Reports per Week',
            data: weeklyCounts,
            backgroundColor: 'rgba(75, 192, 192, 0.6)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Reports Summary'
            }
        }
    };

    return (
        <div>
            <Row className="mb-4">
                <Col>
                    <Card>
                        <Card.Header>
                            <h5>📊 Reports Summary Dashboard</h5>
                            <p className="mb-0 text-muted">Total Reports: {summaryData.totalReports}</p>
                        </Card.Header>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col md={6} className="mb-4">
                    <Card>
                        <Card.Header>
                            <h6>Reports by Course</h6>
                        </Card.Header>
                        <Card.Body>
                            <div style={{ height: '300px' }}>
                                <Bar data={courseChartData} options={chartOptions} />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6} className="mb-4">
                    <Card>
                        <Card.Header>
                            <h6>Reports by Lecturer</h6>
                        </Card.Header>
                        <Card.Body>
                            <div style={{ height: '300px' }}>
                                <Pie data={lecturerChartData} options={chartOptions} />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row>
                <Col md={12} className="mb-4">
                    <Card>
                        <Card.Header>
                            <h6>Weekly Report Distribution</h6>
                        </Card.Header>
                        <Card.Body>
                            <div style={{ height: '300px' }}>
                                <Bar data={weeklyChartData} options={chartOptions} />
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default ReportsSummaryChart;
