import React from 'react';
import { Card, Row, Col, Table } from 'react-bootstrap';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar, Line, Pie, Doughnut } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

const Analytics = () => {
    // Attendance Data
    const attendanceData = {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
        datasets: [
            {
                label: 'DIWA2110 - Web Development',
                data: [85, 78, 92, 88, 76, 95],
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1,
            },
            {
                label: 'DIDB2105 - Database Systems',
                data: [90, 85, 88, 82, 79, 91],
                backgroundColor: 'rgba(255, 99, 132, 0.6)',
                borderColor: 'rgba(255, 99, 132, 1)',
                borderWidth: 1,
            }
        ],
    };

    // Performance Trends
    const performanceData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Average Attendance Rate',
                data: [78, 82, 85, 88, 86, 92],
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                tension: 0.4,
            },
            {
                label: 'Report Submission Rate',
                data: [65, 72, 80, 85, 88, 95],
                borderColor: 'rgba(153, 102, 255, 1)',
                backgroundColor: 'rgba(153, 102, 255, 0.2)',
                tension: 0.4,
            }
        ],
    };

    // Course Distribution
    const courseDistributionData = {
        labels: ['Web Development', 'Database Systems', 'Programming', 'Networking', 'Business IT'],
        datasets: [
            {
                data: [30, 25, 20, 15, 10],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(255, 206, 86, 0.8)',
                    'rgba(75, 192, 192, 0.8)',
                    'rgba(153, 102, 255, 0.8)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    // Student Performance
    const studentPerformanceData = {
        labels: ['Excellent (90-100%)', 'Good (80-89%)', 'Average (70-79%)', 'Below Average (60-69%)', 'Poor (<60%)'],
        datasets: [
            {
                data: [15, 35, 30, 15, 5],
                backgroundColor: [
                    'rgba(75, 192, 192, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(255, 206, 86, 0.8)',
                    'rgba(255, 159, 64, 0.8)',
                    'rgba(255, 99, 132, 0.8)',
                ],
                borderColor: [
                    'rgba(75, 192, 192, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(255, 159, 64, 1)',
                    'rgba(255, 99, 132, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Attendance Analytics',
            },
        },
    };

    // Large Data Table - Detailed Reports
    const detailedReports = [
        { id: 1, course: 'DIWA2110', class: 'DITY2S1 ', lecturer: 'Tsekiso Thokoana', week: 6, date: '2024-03-15', attendance: '40/45', rating: '4.5', status: 'Completed' },
        { id: 2, course: 'DIDB2105', class: 'DBITY3S1 ', lecturer: 'Tlali Mohale', week: 6, date: '2024-03-14', attendance: '35/38', rating: '4.2', status: 'Reviewed' },
        { id: 3, course: 'DIPS2102', class: 'BBITY3S1', lecturer: ' Tseliso Moorosi', week: 5, date: '2024-03-08', attendance: '42/42', rating: '4.8', status: 'Completed' },
        { id: 4, course: 'DIPS2102', class: 'BBITY1S1', lecturer: 'Lijeng Ranooe', week: 5, date: '2024-03-07', attendance: '38/40', rating: '4.3', status: 'Pending' },
        { id: 5, course: 'DINW2108', class: 'DDITY3S1', lecturer: 'Manapo Sekopo', week: 6, date: '2024-03-16', attendance: '32/35', rating: '4.1', status: 'Completed' },
        { id: 6, course: 'DIWA2110', class: 'ITY2S1', lecturer: 'Mpho Takalimane', week: 6, date: '2024-03-13', attendance: '41/45', rating: '4.6', status: 'Completed' },
        { id: 7, course: 'DIDB2105', class: 'BITY4S1', lecturer: 'Liteboho Molaoa', week: 5, date: '2024-03-07', attendance: '36/38', rating: '4.4', status: 'Reviewed' },
        { id: 8, course: 'DIBI2103', class: 'BBITY4S1', lecturer: 'Sello Ntho', week: 6, date: '2024-03-12', attendance: '28/30', rating: '4.0', status: 'Pending' },
        { id: 9, course: 'DIPS2102', class: 'IT4S1', lecturer: 'Lebesa Ranaka', week: 6, date: '2024-03-11', attendance: '39/42', rating: '4.7', status: 'Completed' },
        { id: 10, course: 'DINW2108', class: 'BITY3S1', lecturer: 'Molemo Mapiloko', week: 5, date: '2024-03-06', attendance: '31/35', rating: '4.2', status: 'Reviewed' },
    ];

    return (
        <div className="container-fluid mt-4">
            <h2 className="mb-4">Analytics Dashboard</h2>
            
            {/* Charts Row 1 */}
            <Row className="mb-4">
                <Col md={6} className="mb-4">
                    <Card>
                        <Card.Header>
                            <h5 className="mb-0">Weekly Attendance Comparison</h5>
                        </Card.Header>
                        <Card.Body>
                            <Bar data={attendanceData} options={chartOptions} height={300} />
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={6} className="mb-4">
                    <Card>
                        <Card.Header>
                            <h5 className="mb-0">Performance Trends</h5>
                        </Card.Header>
                        <Card.Body>
                            <Line data={performanceData} options={chartOptions} height={300} />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Charts Row 2 */}
            <Row className="mb-4">
                <Col md={6} className="mb-4">
                    <Card>
                        <Card.Header>
                            <h5 className="mb-0">Course Distribution</h5>
                        </Card.Header>
                        <Card.Body>
                            <Pie data={courseDistributionData} options={chartOptions} height={300} />
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={6} className="mb-4">
                    <Card>
                        <Card.Header>
                            <h5 className="mb-0">Student Performance Distribution</h5>
                        </Card.Header>
                        <Card.Body>
                            <Doughnut data={studentPerformanceData} options={chartOptions} height={300} />
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Large Data Table */}
            <Card>
                <Card.Header>
                    <h5 className="mb-0">Detailed Reports Analysis</h5>
                </Card.Header>
                <Card.Body>
                    <div className="table-responsive" style={{ maxHeight: '600px' }}>
                        <Table striped bordered hover>
                            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 1 }}>
                                <tr>
                                    <th>#</th>
                                    <th>Course Code</th>
                                    <th>Class</th>
                                    <th>Lecturer</th>
                                    <th>Week</th>
                                    <th>Date</th>
                                    <th>Attendance</th>
                                    <th>Rating</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {detailedReports.map((report, index) => (
                                    <tr key={report.id}>
                                        <td>{index + 1}</td>
                                        <td>
                                            <strong>{report.course}</strong>
                                        </td>
                                        <td>{report.class}</td>
                                        <td>{report.lecturer}</td>
                                        <td>Week {report.week}</td>
                                        <td>{report.date}</td>
                                        <td>
                                            <div>{report.attendance}</div>
                                            <small className="text-muted">
                                                ({Math.round((parseInt(report.attendance.split('/')[0]) / parseInt(report.attendance.split('/')[1])) * 100)}%)
                                            </small>
                                        </td>
                                        <td>
                                            <span className={`badge ${
                                                parseFloat(report.rating) >= 4.5 ? 'bg-success' :
                                                parseFloat(report.rating) >= 4.0 ? 'bg-primary' :
                                                parseFloat(report.rating) >= 3.5 ? 'bg-warning' : 'bg-danger'
                                            }`}>
                                                ⭐ {report.rating}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={`badge ${
                                                report.status === 'Completed' ? 'bg-success' :
                                                report.status === 'Reviewed' ? 'bg-info' : 'bg-warning'
                                            }`}>
                                                {report.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button className="btn btn-sm btn-outline-primary me-1">
                                                View
                                            </button>
                                            <button className="btn btn-sm btn-outline-secondary">
                                                Export
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </div>
                </Card.Body>
            </Card>
        </div>
    );
};

export default Analytics;