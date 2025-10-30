import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col, Alert, Badge } from 'react-bootstrap';

const Ratings = () => {
    const [ratings, setRatings] = useState([]);
    const [selectedReport, setSelectedReport] = useState(null);
    const [ratingForm, setRatingForm] = useState({
        rating: 0,
        comment: ''
    });
    const [message, setMessage] = useState('');

    // Mock data - reports that can be rated
    const rateableReports = [
        {
            id: 1,
            course: 'DIWA2110',
            courseName: 'Web Application Development',
            lecturer: 'Dr. John Smith',
            class: 'IT Year 1 A',
            date: '2024-03-15',
            topic: 'React Components and Props',
            venue: 'Room 101'
        },
        {
            id: 2,
            course: 'DIDB2105',
            courseName: 'Database Management Systems',
            lecturer: 'Dr. Sarah Johnson',
            class: 'BIT Year 2 B',
            date: '2024-03-14',
            topic: 'SQL Queries and Joins',
            venue: 'Lab 205'
        },
        {
            id: 3,
            course: 'DIPS2102',
            courseName: 'Programming Fundamentals',
            lecturer: 'Prof. Mike Brown',
            class: 'BBIT Year 3 C',
            date: '2024-03-13',
            topic: 'Object-Oriented Programming',
            venue: 'Room 303'
        }
    ];

    useEffect(() => {
        // Load existing ratings from localStorage
        const savedRatings = JSON.parse(localStorage.getItem('studentRatings') || '[]');
        setRatings(savedRatings);
    }, []);

    const handleRatingSubmit = (e) => {
        e.preventDefault();
        if (!selectedReport || ratingForm.rating === 0) {
            alert('Please select a report and provide a rating');
            return;
        }

        const newRating = {
            id: Date.now(),
            reportId: selectedReport.id,
            course: selectedReport.course,
            lecturer: selectedReport.lecturer,
            class: selectedReport.class,
            date: selectedReport.date,
            rating: ratingForm.rating,
            comment: ratingForm.comment,
            submittedAt: new Date().toISOString(),
            student: 'Current Student' // In real app, get from user data
        };

        const updatedRatings = [...ratings, newRating];
        setRatings(updatedRatings);
        localStorage.setItem('studentRatings', JSON.stringify(updatedRatings));

        setMessage('Rating submitted successfully!');
        setRatingForm({ rating: 0, comment: '' });
        setSelectedReport(null);

        setTimeout(() => setMessage(''), 3000);
    };

    const getRatingColor = (rating) => {
        if (rating >= 4.5) return 'success';
        if (rating >= 4.0) return 'primary';
        if (rating >= 3.5) return 'warning';
        return 'danger';
    };

    const renderStars = (rating, interactive = false, onRate = null) => {
        return (
            <div>
                {[1, 2, 3, 4, 5].map((star) => (
                    <span
                        key={star}
                        style={{
                            cursor: interactive ? 'pointer' : 'default',
                            color: star <= rating ? '#ffc107' : '#e4e5e9',
                            fontSize: '24px'
                        }}
                        onClick={() => interactive && onRate && onRate(star)}
                    >
                        ★
                    </span>
                ))}
            </div>
        );
    };

    return (
        <div className="container-fluid mt-4">
            <Row>
                <Col md={6}>
                    <Card>
                        <Card.Header>
                            <h4>⭐ Rate Your Lectures</h4>
                        </Card.Header>
                        <Card.Body>
                            {message && <Alert variant="success">{message}</Alert>}
                            
                            <Form onSubmit={handleRatingSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Select Lecture to Rate</Form.Label>
                                    <Form.Select
                                        value={selectedReport?.id || ''}
                                        onChange={(e) => {
                                            const reportId = parseInt(e.target.value);
                                            const report = rateableReports.find(r => r.id === reportId);
                                            setSelectedReport(report);
                                        }}
                                    >
                                        <option value="">Choose a lecture...</option>
                                        {rateableReports.map(report => (
                                            <option key={report.id} value={report.id}>
                                                {report.course} - {report.lecturer} ({report.date})
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>

                                {selectedReport && (
                                    <>
                                        <Card className="mb-3 bg-light">
                                            <Card.Body>
                                                <h6>Lecture Details:</h6>
                                                <p><strong>Course:</strong> {selectedReport.courseName}</p>
                                                <p><strong>Lecturer:</strong> {selectedReport.lecturer}</p>
                                                <p><strong>Class:</strong> {selectedReport.class}</p>
                                                <p><strong>Topic:</strong> {selectedReport.topic}</p>
                                                <p><strong>Date:</strong> {selectedReport.date}</p>
                                            </Card.Body>
                                        </Card>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Rating</Form.Label>
                                            <div>
                                                {renderStars(ratingForm.rating, true, (star) => 
                                                    setRatingForm({...ratingForm, rating: star})
                                                )}
                                                <div className="text-muted mt-1">
                                                    {ratingForm.rating > 0 && `Selected: ${ratingForm.rating} stars`}
                                                </div>
                                            </div>
                                        </Form.Group>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Comments (Optional)</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={3}
                                                placeholder="Share your feedback about this lecture..."
                                                value={ratingForm.comment}
                                                onChange={(e) => setRatingForm({...ratingForm, comment: e.target.value})}
                                            />
                                        </Form.Group>

                                        <Button variant="primary" type="submit">
                                            Submit Rating
                                        </Button>
                                    </>
                                )}
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6}>
                    <Card>
                        <Card.Header>
                            <h4>📊 Your Previous Ratings</h4>
                        </Card.Header>
                        <Card.Body>
                            {ratings.length === 0 ? (
                                <p className="text-muted">You haven't submitted any ratings yet.</p>
                            ) : (
                                <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                                    {ratings.map(rating => (
                                        <Card key={rating.id} className="mb-3">
                                            <Card.Body>
                                                <div className="d-flex justify-content-between align-items-start">
                                                    <div>
                                                        <h6>{rating.course}</h6>
                                                        <p className="mb-1">
                                                            <strong>Lecturer:</strong> {rating.lecturer}
                                                        </p>
                                                        <p className="mb-1">
                                                            <strong>Class:</strong> {rating.class}
                                                        </p>
                                                        <p className="mb-1">
                                                            <strong>Date:</strong> {rating.date}
                                                        </p>
                                                        {rating.comment && (
                                                            <p className="mb-1">
                                                                <strong>Comment:</strong> {rating.comment}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <Badge bg={getRatingColor(rating.rating)}>
                                                        {rating.rating}/5
                                                    </Badge>
                                                </div>
                                                <div className="mt-2">
                                                    {renderStars(rating.rating)}
                                                </div>
                                                <small className="text-muted">
                                                    Submitted: {new Date(rating.submittedAt).toLocaleDateString()}
                                                </small>
                                            </Card.Body>
                                        </Card>
                                    ))}
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Ratings;