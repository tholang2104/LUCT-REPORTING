import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Row, Col, Form, ProgressBar, Button, Modal } from 'react-bootstrap';
import axios from 'axios';

const PRLRatingView = () => {
    const [ratings, setRatings] = useState([]);
    const [filteredRatings, setFilteredRatings] = useState([]);
    const [selectedLecturer, setSelectedLecturer] = useState('all');
    const [selectedCourse, setSelectedCourse] = useState('all');
    const [showDetails, setShowDetails] = useState(false);
    const [selectedRating, setSelectedRating] = useState(null);

    const API_BASE_URL = 'http://localhost:5000/api';

    useEffect(() => {
        fetchAllRatings();
    }, []);

    useEffect(() => {
        filterRatings();
    }, [ratings, selectedLecturer, selectedCourse]);

    const fetchAllRatings = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/ratings`);
            setRatings(response.data);
        } catch (error) {
            console.error('Error fetching ratings:', error);
            // Mock data for demo
            const mockRatings = [
                {
                    id: 1,
                    course_code: 'DIWA2110',
                    course_name: 'Web Application Development',
                    lecturer_name: 'Mrs Tholang',
                    class_name: 'IT Year 1 Group A',
                    date_of_lecture: '2024-03-15',
                    topic_taught: 'React Components',
                    rating_value: 4.5,
                    understanding_rating: 5,
                    preparation_rating: 4,
                    communication_rating: 4,
                    comment: 'Great lecture! Very engaging.',
                    student_name: 'Student 1'
                },
                {
                    id: 2,
                    course_code: 'DIDB2105',
                    course_name: 'Database Management',
                    lecturer_name: 'Sir Lekoatsa',
                    class_name: 'BIT Year 2 Group B',
                    date_of_lecture: '2024-03-14',
                    topic_taught: 'SQL Queries',
                    rating_value: 4.2,
                    understanding_rating: 4,
                    preparation_rating: 5,
                    communication_rating: 4,
                    comment: 'Clear explanations',
                    student_name: 'Student 2'
                },
                {
                    id: 3,
                    course_code: 'DIPS2102',
                    course_name: 'Programming Fundamentals',
                    lecturer_name: 'Sir THABO',
                    class_name: 'BBIT Year 3 Group C',
                    date_of_lecture: '2024-03-13',
                    topic_taught: 'OOP Principles',
                    rating_value: 4.8,
                    understanding_rating: 5,
                    preparation_rating: 5,
                    communication_rating: 4,
                    comment: 'Excellent teaching methodology',
                    student_name: 'Student 3'
                }
            ];
            setRatings(mockRatings);
        }
    };

    const filterRatings = () => {
        let filtered = ratings;
        
        if (selectedLecturer !== 'all') {
            filtered = filtered.filter(r => r.lecturer_name === selectedLecturer);
        }
        
        if (selectedCourse !== 'all') {
            filtered = filtered.filter(r => r.course_code === selectedCourse);
        }
        
        setFilteredRatings(filtered);
    };

    const getUniqueLecturers = () => {
        return [...new Set(ratings.map(r => r.lecturer_name))];
    };

    const getUniqueCourses = () => {
        return [...new Set(ratings.map(r => r.course_code))];
    };

    const getRatingColor = (rating) => {
        if (rating >= 4.5) return 'success';
        if (rating >= 4.0) return 'primary';
        if (rating >= 3.5) return 'warning';
        return 'danger';
    };

    const getLecturerStats = () => {
        const lecturerStats = {};
        getUniqueLecturers().forEach(lecturer => {
            const lecturerRatings = ratings.filter(r => r.lecturer_name === lecturer);
            const avgRating = lecturerRatings.reduce((sum, r) => sum + r.rating_value, 0) / lecturerRatings.length;
            lecturerStats[lecturer] = {
                count: lecturerRatings.length,
                average: avgRating.toFixed(1),
                courses: [...new Set(lecturerRatings.map(r => r.course_code))]
            };
        });
        return lecturerStats;
    };

    const handleViewDetails = (rating) => {
        setSelectedRating(rating);
        setShowDetails(true);
    };

    const lecturerStats = getLecturerStats();

    return (
        <div className="container-fluid mt-4">
            <Card>
                <Card.Header>
                    <h3>📊 Principal Lecturer - Ratings Monitoring</h3>
                    <p className="mb-0 text-muted">Monitor all student ratings across lecturers</p>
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
                                    {getUniqueLecturers().map(lecturer => (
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
                                    {getUniqueCourses().map(course => (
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

                    {/* Lecturer Performance Summary */}
                    <Card className="mb-4">
                        <Card.Header>
                            <h5>👨‍🏫 Lecturer Performance Summary</h5>
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                {Object.entries(lecturerStats).map(([lecturer, stats]) => (
                                    <Col md={6} lg={4} key={lecturer} className="mb-3">
                                        <Card>
                                            <Card.Body>
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <h6 className="mb-1">{lecturer}</h6>
                                                        <small className="text-muted">
                                                            {stats.count} ratings
                                                        </small>
                                                        <div>
                                                            {stats.courses.map(course => (
                                                                <Badge key={course} bg="secondary" className="me-1">
                                                                    {course}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="text-end">
                                                        <Badge bg={getRatingColor(stats.average)}>
                                                            {stats.average}/5
                                                        </Badge>
                                                        <ProgressBar 
                                                            now={(stats.average / 5) * 100}
                                                            variant={getRatingColor(stats.average)}
                                                            className="mt-1"
                                                            style={{ width: '80px' }}
                                                        />
                                                    </div>
                                                </div>
                                            </Card.Body>
                                        </Card>
                                    </Col>
                                ))}
                            </Row>
                        </Card.Body>
                    </Card>

                    {/* Detailed Ratings */}
                    <Card>
                        <Card.Header className="d-flex justify-content-between align-items-center">
                            <h5>📋 All Student Ratings</h5>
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
                                            <th>Student</th>
                                            <th>Overall</th>
                                            <th>Understanding</th>
                                            <th>Preparation</th>
                                            <th>Communication</th>
                                            <th>Feedback</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredRatings.map(rating => (
                                            <tr key={rating.id}>
                                                <td>{rating.date_of_lecture}</td>
                                                <td>
                                                    <strong>{rating.course_code}</strong>
                                                    <br />
                                                    <small>{rating.course_name}</small>
                                                </td>
                                                <td>{rating.lecturer_name}</td>
                                                <td>{rating.class_name}</td>
                                                <td>{rating.student_name}</td>
                                                <td>
                                                    <Badge bg={getRatingColor(rating.rating_value)}>
                                                        {rating.rating_value}/5
                                                    </Badge>
                                                </td>
                                                <td>{rating.understanding_rating}/5</td>
                                                <td>{rating.preparation_rating}/5</td>
                                                <td>{rating.communication_rating}/5</td>
                                                <td>
                                                    {rating.comment ? (
                                                        <small title={rating.comment}>
                                                            {rating.comment.length > 30 
                                                                ? `${rating.comment.substring(0, 30)}...` 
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
                                    <p><strong>Course:</strong> {selectedRating.course_name}</p>
                                    <p><strong>Lecturer:</strong> {selectedRating.lecturer_name}</p>
                                    <p><strong>Class:</strong> {selectedRating.class_name}</p>
                                    <p><strong>Date:</strong> {selectedRating.date_of_lecture}</p>
                                    <p><strong>Topic:</strong> {selectedRating.topic_taught}</p>
                                </Col>
                                <Col md={6}>
                                    <h6>Rating Details</h6>
                                    <p><strong>Student:</strong> {selectedRating.student_name}</p>
                                    <p><strong>Overall Rating:</strong> 
                                        <Badge bg={getRatingColor(selectedRating.rating_value)} className="ms-2">
                                            {selectedRating.rating_value}/5
                                        </Badge>
                                    </p>
                                    <p><strong>Content Understanding:</strong> {selectedRating.understanding_rating}/5</p>
                                    <p><strong>Lecturer Preparation:</strong> {selectedRating.preparation_rating}/5</p>
                                    <p><strong>Communication Skills:</strong> {selectedRating.communication_rating}/5</p>
                                </Col>
                            </Row>
                            {selectedRating.comment && (
                                <>
                                    <hr />
                                    <h6>Student Feedback</h6>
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

export default PRLRatingView;