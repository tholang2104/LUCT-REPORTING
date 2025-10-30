import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Form, Row, Col, ProgressBar, Button, Modal } from 'react-bootstrap';

const PLRatingsView = () => {
    const [ratings, setRatings] = useState([]);
    const [filter, setFilter] = useState('all');
    const [selectedLecturer, setSelectedLecturer] = useState('all');
    const [selectedCourse, setSelectedCourse] = useState('all');
    const [showDetails, setShowDetails] = useState(false);
    const [selectedRating, setSelectedRating] = useState(null);

    useEffect(() => {
        // Load all student ratings from localStorage
        const allRatings = JSON.parse(localStorage.getItem('studentRatings') || '[]');
        setRatings(allRatings);
    }, []);

    // Get unique lecturers and courses for filters
    const uniqueLecturers = [...new Set(ratings.map(r => r.lecturer))];
    const uniqueCourses = [...new Set(ratings.map(r => r.course))];

    // Filter ratings based on selections
    const filteredRatings = ratings.filter(rating => {
        const matchesLecturer = selectedLecturer === 'all' || rating.lecturer === selectedLecturer;
        const matchesCourse = selectedCourse === 'all' || rating.course === selectedCourse;
        return matchesLecturer && matchesCourse;
    });

    // Calculate statistics
    const getAverageRating = (lecturer = null, course = null) => {
        let filtered = ratings;
        if (lecturer) filtered = filtered.filter(r => r.lecturer === lecturer);
        if (course) filtered = filtered.filter(r => r.course === course);
        
        if (filtered.length === 0) return 0;
        const total = filtered.reduce((sum, r) => sum + r.overallRating, 0);
        return (total / filtered.length).toFixed(1);
    };

    const getRatingDistribution = () => {
        const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
        ratings.forEach(rating => {
            distribution[rating.overallRating]++;
        });
        return distribution;
    };

    const getRatingColor = (rating) => {
        if (rating >= 4.5) return 'success';
        if (rating >= 4.0) return 'primary';
        if (rating >= 3.5) return 'warning';
        return 'danger';
    };

    const renderStars = (rating) => {
        return (
            <div>
                {[1, 2, 3, 4, 5].map((star) => (
                    <span
                        key={star}
                        style={{
                            color: star <= rating ? '#ffc107' : '#e4e5e9',
                            fontSize: '16px'
                        }}
                    >
                        ★
                    </span>
                ))}
            </div>
        );
    };

    const getLecturerPerformance = () => {
        const lecturerStats = {};
        uniqueLecturers.forEach(lecturer => {
            const lecturerRatings = ratings.filter(r => r.lecturer === lecturer);
            const avgRating = getAverageRating(lecturer);
            lecturerStats[lecturer] = {
                count: lecturerRatings.length,
                average: avgRating,
                courses: [...new Set(lecturerRatings.map(r => r.course))]
            };
        });
        return lecturerStats;
    };

    const handleViewDetails = (rating) => {
        setSelectedRating(rating);
        setShowDetails(true);
    };

    const ratingDistribution = getRatingDistribution();
    const lecturerPerformance = getLecturerPerformance();

    return (
        <div className="container-fluid mt-4">
            <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <div>
                        <h3>📊 Program Leader - Ratings Overview</h3>
                        <p className="mb-0 text-muted">Monitor all student ratings across the program</p>
                    </div>
                    <Badge bg="primary">
                        Total Ratings: {ratings.length}
                    </Badge>
                </Card.Header>
                <Card.Body>
                    {/* Filters */}
                    <Row className="mb-4">
                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>Filter by Lecturer</Form.Label>
                                <Form.Select
                                    value={selectedLecturer}
                                    onChange={(e) => setSelectedLecturer(e.target.value)}
                                >
                                    <option value="all">All Lecturers</option>
                                    {uniqueLecturers.map(lecturer => (
                                        <option key={lecturer} value={lecturer}>{lecturer}</option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>Filter by Course</Form.Label>
                                <Form.Select
                                    value={selectedCourse}
                                    onChange={(e) => setSelectedCourse(e.target.value)}
                                >
                                    <option value="all">All Courses</option>
                                    {uniqueCourses.map(course => (
                                        <option key={course} value={course}>{course}</option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>Actions</Form.Label>
                                <div>
                                    <Button 
                                        variant="outline-primary" 
                                        size="sm"
                                        onClick={() => {
                                            setSelectedLecturer('all');
                                            setSelectedCourse('all');
                                        }}
                                    >
                                        Clear Filters
                                    </Button>
                                </div>
                            </Form.Group>
                        </Col>
                    </Row>

                    {/* Statistics Cards */}
                    <Row className="mb-4">
                        <Col md={3}>
                            <Card className="text-center bg-light">
                                <Card.Body>
                                    <h4 className="text-primary">{ratings.length}</h4>
                                    <p className="mb-0">Total Ratings</p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={3}>
                            <Card className="text-center bg-light">
                                <Card.Body>
                                    <h4 className="text-success">{getAverageRating()}</h4>
                                    <p className="mb-0">Average Rating</p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={3}>
                            <Card className="text-center bg-light">
                                <Card.Body>
                                    <h4 className="text-info">{uniqueLecturers.length}</h4>
                                    <p className="mb-0">Lecturers Rated</p>
                                </Card.Body>
                            </Card>
                        </Col>
                        <Col md={3}>
                            <Card className="text-center bg-light">
                                <Card.Body>
                                    <h4 className="text-warning">{uniqueCourses.length}</h4>
                                    <p className="mb-0">Courses Covered</p>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    {/* Rating Distribution */}
                    <Card className="mb-4">
                        <Card.Header>
                            <h5>📈 Rating Distribution</h5>
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                {[5, 4, 3, 2, 1].map(stars => (
                                    <Col key={stars} md={2} className="text-center">
                                        <div className="mb-2">
                                            {renderStars(stars)}
                                        </div>
                                        <h4>{ratingDistribution[stars]}</h4>
                                        <small className="text-muted">
                                            {((ratingDistribution[stars] / ratings.length) * 100).toFixed(1)}%
                                        </small>
                                        <ProgressBar 
                                            now={(ratingDistribution[stars] / ratings.length) * 100}
                                            variant={getRatingColor(stars)}
                                            className="mt-1"
                                        />
                                    </Col>
                                ))}
                            </Row>
                        </Card.Body>
                    </Card>

                    {/* Lecturer Performance */}
                    <Card className="mb-4">
                        <Card.Header>
                            <h5>👨‍🏫 Lecturer Performance Summary</h5>
                        </Card.Header>
                        <Card.Body>
                            <Table striped bordered hover>
                                <thead>
                                    <tr>
                                        <th>Lecturer</th>
                                        <th>Courses</th>
                                        <th>Ratings Count</th>
                                        <th>Average Rating</th>
                                        <th>Performance</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Object.entries(lecturerPerformance).map(([lecturer, stats]) => (
                                        <tr key={lecturer}>
                                            <td>
                                                <strong>{lecturer}</strong>
                                            </td>
                                            <td>
                                                {stats.courses.map(course => (
                                                    <Badge key={course} bg="secondary" className="me-1 mb-1">
                                                        {course}
                                                    </Badge>
                                                ))}
                                            </td>
                                            <td>{stats.count}</td>
                                            <td>
                                                <Badge bg={getRatingColor(stats.average)}>
                                                    {stats.average}/5
                                                </Badge>
                                            </td>
                                            <td>
                                                <ProgressBar 
                                                    now={(stats.average / 5) * 100}
                                                    variant={getRatingColor(stats.average)}
                                                    label={`${stats.average}/5`}
                                                />
                                            </td>
                                            <td>
                                                <Button 
                                                    variant="outline-primary" 
                                                    size="sm"
                                                    onClick={() => setSelectedLecturer(lecturer)}
                                                >
                                                    Filter
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>

                    {/* Detailed Ratings Table */}
                    <Card>
                        <Card.Header className="d-flex justify-content-between align-items-center">
                            <h5>📋 Detailed Student Ratings</h5>
                            <Badge bg="info">
                                Showing: {filteredRatings.length} ratings
                            </Badge>
                        </Card.Header>
                        <Card.Body>
                            <div className="table-responsive" style={{ maxHeight: '500px' }}>
                                <Table striped bordered hover>
                                    <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white' }}>
                                        <tr>
                                            <th>Date</th>
                                            <th>Course</th>
                                            <th>Lecturer</th>
                                            <th>Class</th>
                                            <th>Topic</th>
                                            <th>Overall</th>
                                            <th>Understanding</th>
                                            <th>Preparation</th>
                                            <th>Communication</th>
                                            <th>Comment</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredRatings.map(rating => (
                                            <tr key={rating.id}>
                                                <td>{rating.date}</td>
                                                <td>
                                                    <strong>{rating.course}</strong>
                                                    <br />
                                                    <small>{rating.courseName}</small>
                                                </td>
                                                <td>{rating.lecturer}</td>
                                                <td>{rating.class}</td>
                                                <td>
                                                    <small title={rating.topic}>
                                                        {rating.topic.length > 30 
                                                            ? `${rating.topic.substring(0, 30)}...`
                                                            : rating.topic
                                                        }
                                                    </small>
                                                </td>
                                                <td>
                                                    <div className="text-center">
                                                        <Badge bg={getRatingColor(rating.overallRating)}>
                                                            {rating.overallRating}/5
                                                        </Badge>
                                                        {renderStars(rating.overallRating)}
                                                    </div>
                                                </td>
                                                <td>{rating.understanding}/5</td>
                                                <td>{rating.preparation}/5</td>
                                                <td>{rating.communication}/5</td>
                                                <td>
                                                    {rating.comment ? (
                                                        <small title={rating.comment}>
                                                            {rating.comment.length > 50 
                                                                ? `${rating.comment.substring(0, 50)}...` 
                                                                : rating.comment
                                                            }
                                                        </small>
                                                    ) : (
                                                        <span className="text-muted">No comment</span>
                                                    )}
                                                </td>
                                                <td>
                                                    <Button 
                                                        variant="outline-info" 
                                                        size="sm"
                                                        onClick={() => handleViewDetails(rating)}
                                                    >
                                                        View
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            </div>

                            {filteredRatings.length === 0 && (
                                <div className="text-center text-muted py-5">
                                    <h5>No ratings found</h5>
                                    <p>No student ratings match your current filters.</p>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Card.Body>
            </Card>

            {/* Rating Details Modal */}
            <Modal show={showDetails} onHide={() => setShowDetails(false)} size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>Rating Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {selectedRating && (
                        <div>
                            <Row>
                                <Col md={6}>
                                    <h6>Lecture Information</h6>
                                    <p><strong>Course:</strong> {selectedRating.courseName}</p>
                                    <p><strong>Lecturer:</strong> {selectedRating.lecturer}</p>
                                    <p><strong>Class:</strong> {selectedRating.class}</p>
                                    <p><strong>Date:</strong> {selectedRating.date}</p>
                                    <p><strong>Topic:</strong> {selectedRating.topic}</p>
                                </Col>
                                <Col md={6}>
                                    <h6>Rating Details</h6>
                                    <p><strong>Overall Rating:</strong> 
                                        <Badge bg={getRatingColor(selectedRating.overallRating)} className="ms-2">
                                            {selectedRating.overallRating}/5
                                        </Badge>
                                    </p>
                                    <p><strong>Content Understanding:</strong> {selectedRating.understanding}/5</p>
                                    <p><strong>Lecturer Preparation:</strong> {selectedRating.preparation}/5</p>
                                    <p><strong>Communication Skills:</strong> {selectedRating.communication}/5</p>
                                    <p><strong>Submitted:</strong> {new Date(selectedRating.submittedAt).toLocaleString()}</p>
                                </Col>
                            </Row>
                            {selectedRating.comment && (
                                <>
                                    <hr />
                                    <h6>Student Comment</h6>
                                    <Card className="bg-light">
                                        <Card.Body>
                                            <p className="mb-0">{selectedRating.comment}</p>
                                        </Card.Body>
                                    </Card>
                                </>
                            )}
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDetails(false)}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default PLRatingsView;