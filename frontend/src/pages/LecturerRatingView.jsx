import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Row, Col, ProgressBar } from 'react-bootstrap';
import axios from 'axios';

const LecturerRatingView = () => {
    const [ratings, setRatings] = useState([]);
    const [stats, setStats] = useState({});

    const API_BASE_URL = 'http://localhost:5000/api';

    useEffect(() => {
        fetchRatings();
    }, []);

    const fetchRatings = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/ratings`);
            // Filter ratings for current lecturer (in real app, filter by logged-in lecturer)
            const lecturerRatings = response.data.filter(r => r.lecturer_name === 'Dr. John Smith');
            setRatings(lecturerRatings);
            calculateStats(lecturerRatings);
        } catch (error) {
            console.error('Error fetching ratings:', error);
            // Mock data for demo
            const mockRatings = [
                {
                    id: 1,
                    course_code: 'DIWA2110',
                    course_name: 'Web Application Development',
                    class_name: 'IT Year 1 Group A',
                    date_of_lecture: '2024-03-15',
                    topic_taught: 'React Components',
                    rating_value: 4.5,
                    understanding_rating: 5,
                    preparation_rating: 4,
                    communication_rating: 4,
                    comment: 'Great lecture! Very engaging.'
                },
                {
                    id: 2,
                    course_code: 'DIDB2105',
                    course_name: 'Database Management',
                    class_name: 'BIT Year 2 Group B',
                    date_of_lecture: '2024-03-14',
                    topic_taught: 'SQL Queries',
                    rating_value: 4.2,
                    understanding_rating: 4,
                    preparation_rating: 5,
                    communication_rating: 4,
                    comment: 'Clear explanations'
                }
            ];
            setRatings(mockRatings);
            calculateStats(mockRatings);
        }
    };

    const calculateStats = (ratingData) => {
        if (ratingData.length === 0) {
            setStats({});
            return;
        }

        const totalRatings = ratingData.length;
        const avgOverall = ratingData.reduce((sum, r) => sum + r.rating_value, 0) / totalRatings;
        const avgUnderstanding = ratingData.reduce((sum, r) => sum + r.understanding_rating, 0) / totalRatings;
        const avgPreparation = ratingData.reduce((sum, r) => sum + r.preparation_rating, 0) / totalRatings;
        const avgCommunication = ratingData.reduce((sum, r) => sum + r.communication_rating, 0) / totalRatings;

        setStats({
            totalRatings,
            avgOverall: avgOverall.toFixed(1),
            avgUnderstanding: avgUnderstanding.toFixed(1),
            avgPreparation: avgPreparation.toFixed(1),
            avgCommunication: avgCommunication.toFixed(1)
        });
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

    return (
        <div className="container-fluid mt-4">
            <Card>
                <Card.Header>
                    <h3>📊 My Teaching Ratings</h3>
                    <p className="mb-0 text-muted">Student feedback for your lectures</p>
                </Card.Header>
                <Card.Body>
                    {/* Statistics */}
                    {stats.totalRatings > 0 && (
                        <Row className="mb-4">
                            <Col md={3}>
                                <Card className="text-center bg-light">
                                    <Card.Body>
                                        <h4 className="text-primary">{stats.totalRatings}</h4>
                                        <p className="mb-0">Total Ratings</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col md={3}>
                                <Card className="text-center bg-light">
                                    <Card.Body>
                                        <h4 className="text-success">{stats.avgOverall}/5</h4>
                                        <p className="mb-0">Overall Rating</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col md={3}>
                                <Card className="text-center bg-light">
                                    <Card.Body>
                                        <h4 className="text-info">{stats.avgUnderstanding}/5</h4>
                                        <p className="mb-0">Understanding</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col md={3}>
                                <Card className="text-center bg-light">
                                    <Card.Body>
                                        <h4 className="text-warning">{stats.avgPreparation}/5</h4>
                                        <p className="mb-0">Preparation</p>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    )}

                    {/* Rating Distribution */}
                    {stats.totalRatings > 0 && (
                        <Card className="mb-4">
                            <Card.Header>
                                <h5>📈 Rating Distribution</h5>
                            </Card.Header>
                            <Card.Body>
                                <Row>
                                    <Col md={4}>
                                        <h6>Overall Rating</h6>
                                        <ProgressBar 
                                            now={(stats.avgOverall / 5) * 100} 
                                            variant={getRatingColor(stats.avgOverall)} 
                                            label={`${stats.avgOverall}/5`}
                                        />
                                    </Col>
                                    <Col md={4}>
                                        <h6>Content Understanding</h6>
                                        <ProgressBar 
                                            now={(stats.avgUnderstanding / 5) * 100} 
                                            variant={getRatingColor(stats.avgUnderstanding)} 
                                            label={`${stats.avgUnderstanding}/5`}
                                        />
                                    </Col>
                                    <Col md={4}>
                                        <h6>Communication Skills</h6>
                                        <ProgressBar 
                                            now={(stats.avgCommunication / 5) * 100} 
                                            variant={getRatingColor(stats.avgCommunication)} 
                                            label={`${stats.avgCommunication}/5`}
                                        />
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    )}

                    {/* Ratings Table */}
                    <Card>
                        <Card.Header>
                            <h5>📋 Student Ratings</h5>
                        </Card.Header>
                        <Card.Body>
                            {ratings.length === 0 ? (
                                <div className="text-center text-muted py-4">
                                    <h5>No ratings yet</h5>
                                    <p>Student ratings will appear here once they rate your lectures.</p>
                                </div>
                            ) : (
                                <Table striped bordered hover responsive>
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Course</th>
                                            <th>Class</th>
                                            <th>Topic</th>
                                            <th>Overall</th>
                                            <th>Understanding</th>
                                            <th>Preparation</th>
                                            <th>Communication</th>
                                            <th>Student Feedback</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {ratings.map(rating => (
                                            <tr key={rating.id}>
                                                <td>{rating.date_of_lecture}</td>
                                                <td>
                                                    <strong>{rating.course_code}</strong>
                                                    <br />
                                                    <small>{rating.course_name}</small>
                                                </td>
                                                <td>{rating.class_name}</td>
                                                <td>{rating.topic_taught}</td>
                                                <td>
                                                    <Badge bg={getRatingColor(rating.rating_value)}>
                                                        {rating.rating_value}/5
                                                    </Badge>
                                                    {renderStars(rating.rating_value)}
                                                </td>
                                                <td>{rating.understanding_rating}/5</td>
                                                <td>{rating.preparation_rating}/5</td>
                                                <td>{rating.communication_rating}/5</td>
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
                                            </tr>
                                        ))}
                                    </tbody>
                                </Table>
                            )}
                        </Card.Body>
                    </Card>
                </Card.Body>
            </Card>
        </div>
    );
};

export default LecturerRatingView;