import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col, Alert, Badge, Table, ProgressBar } from 'react-bootstrap';

const StudentRating = () => {
    const [ratings, setRatings] = useState([]);
    const [selectedLecture, setSelectedLecture] = useState(null);
    const [ratingForm, setRatingForm] = useState({
        rating: 0,
        comment: '',
        understanding: 3,
        preparation: 3,
        communication: 3
    });
    const [message, setMessage] = useState('');

    // Mock data - lectures that can be rated (from reports)
    const availableLectures = [
        {
            id: 901018743,
            course: 'DIWA2110',
            courseName: 'Web Application Development',
            lecturer: 'Tsekiso Thokoana',
            class: 'DITY2S1',
            date: '2024-03-15',
            topic: 'React Components and Props',
            venue: 'MM 5',
            week: 11
        },
        {
            id: 901018743,
            course: 'DIDB2105',
            courseName: 'Database Management Systems',
            lecturer: 'Liteboho Molaoa',
            class: 'DBITY2S1',
            date: '2025-10-14',
            topic: 'SQL Queries and Joins',
            venue: 'MM 5',
            week: 11
        },
        {
            id: 901018743,
            course: 'DIPS2102',
            courseName: 'Programming Fundamentals',
            lecturer: 'Mpho Takalimane',
            class: 'DITY2S1',
            date: '2025-10-13',
            topic: 'Object-Oriented Programming',
            venue: 'MM 7',
            week: 11
        },
        {
            id: 901018743,
            course: 'DINW2108',
            courseName: 'Network Fundamentals',
            lecturer: 'Mohale Tlali',
            class: 'DITY2S1',
            date: '2025-10-15',
            topic: 'TCP/IP Protocol',
            venue: 'LR 6',
            week: 11
        }
    ];

    useEffect(() => {
        // Load existing ratings from localStorage
        const savedRatings = JSON.parse(localStorage.getItem('studentRatings') || '[]');
        setRatings(savedRatings);
    }, []);

    const handleRatingSubmit = (e) => {
        e.preventDefault();
        if (!selectedLecture || ratingForm.rating === 0) {
            alert('Please select a lecture and provide an overall rating');
            return;
        }

        const newRating = {
            id: Date.now(),
            lectureId: selectedLecture.id,
            course: selectedLecture.course,
            courseName: selectedLecture.courseName,
            lecturer: selectedLecture.lecturer,
            class: selectedLecture.class,
            date: selectedLecture.date,
            topic: selectedLecture.topic,
            overallRating: ratingForm.rating,
            understanding: ratingForm.understanding,
            preparation: ratingForm.preparation,
            communication: ratingForm.communication,
            comment: ratingForm.comment,
            submittedAt: new Date().toISOString(),
            studentName: 'Current Student', // In real app, get from user data
            studentId: 'STU001' // In real app, get from user data
        };

        const updatedRatings = [...ratings, newRating];
        setRatings(updatedRatings);
        localStorage.setItem('studentRatings', JSON.stringify(updatedRatings));

        setMessage('✅ Rating submitted successfully!');
        setRatingForm({ 
            rating: 0, 
            comment: '',
            understanding: 3,
            preparation: 3,
            communication: 3
        });
        setSelectedLecture(null);

        setTimeout(() => setMessage(''), 5000);
    };

    const getRatingColor = (rating) => {
        if (rating >= 4.5) return 'success';
        if (rating >= 4.0) return 'primary';
        if (rating >= 3.5) return 'warning';
        return 'danger';
    };

    const renderStars = (rating, interactive = false, onRate = null) => {
        return (
            <div className="star-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                    <span
                        key={star}
                        className="star"
                        style={{
                            cursor: interactive ? 'pointer' : 'default',
                            color: star <= rating ? '#ffc107' : '#e4e5e9',
                            fontSize: interactive ? '28px' : '20px',
                            marginRight: '2px'
                        }}
                        onClick={() => interactive && onRate && onRate(star)}
                    >
                        ★
                    </span>
                ))}
            </div>
        );
    };

    const getRatingText = (rating) => {
        if (rating >= 4.5) return 'Excellent';
        if (rating >= 4.0) return 'Very Good';
        if (rating >= 3.5) return 'Good';
        if (rating >= 3.0) return 'Average';
        if (rating >= 2.0) return 'Poor';
        return 'Very Poor';
    };

    // Check if lecture is already rated
    const isLectureRated = (lectureId) => {
        return ratings.some(rating => rating.lectureId === lectureId);
    };

    return (
        <div className="container-fluid mt-4">
            <Row>
                <Col lg={8}>
                    <Card className="mb-4">
                        <Card.Header className="bg-primary text-white">
                            <h4>⭐ Rate Your Lecture</h4>
                        </Card.Header>
                        <Card.Body>
                            {message && <Alert variant="success">{message}</Alert>}
                            
                            <Form onSubmit={handleRatingSubmit}>
                                <Form.Group className="mb-4">
                                    <Form.Label><h6>Select Lecture to Rate</h6></Form.Label>
                                    <Form.Select
                                        value={selectedLecture?.id || ''}
                                        onChange={(e) => {
                                            const lectureId = parseInt(e.target.value);
                                            const lecture = availableLectures.find(l => l.id === lectureId);
                                            setSelectedLecture(lecture);
                                        }}
                                        size="lg"
                                    >
                                        <option value="">Choose a lecture to rate...</option>
                                        {availableLectures.map(lecture => (
                                            <option 
                                                key={lecture.id} 
                                                value={lecture.id}
                                                disabled={isLectureRated(lecture.id)}
                                            >
                                                {lecture.course} - {lecture.lecturer} ({lecture.date}) 
                                                {isLectureRated(lecture.id) && ' - Already Rated'}
                                            </option>
                                        ))}
                                    </Form.Select>
                                </Form.Group>

                                {selectedLecture && !isLectureRated(selectedLecture.id) && (
                                    <>
                                        {/* Lecture Details */}
                                        <Card className="mb-4 bg-light">
                                            <Card.Body>
                                                <h5>📚 Lecture Details</h5>
                                                <Row>
                                                    <Col md={6}>
                                                        <p><strong>Course:</strong> {selectedLecture.courseName}</p>
                                                        <p><strong>Lecturer:</strong> {selectedLecture.lecturer}</p>
                                                        <p><strong>Class:</strong> {selectedLecture.class}</p>
                                                    </Col>
                                                    <Col md={6}>
                                                        <p><strong>Date:</strong> {selectedLecture.date}</p>
                                                        <p><strong>Topic:</strong> {selectedLecture.topic}</p>
                                                        <p><strong>Venue:</strong> {selectedLecture.venue}</p>
                                                    </Col>
                                                </Row>
                                            </Card.Body>
                                        </Card>

                                        {/* Overall Rating */}
                                        <Form.Group className="mb-4">
                                            <Form.Label><h6>Overall Rating</h6></Form.Label>
                                            <div className="text-center">
                                                {renderStars(ratingForm.rating, true, (star) => 
                                                    setRatingForm({...ratingForm, rating: star})
                                                )}
                                                <div className="mt-2">
                                                    {ratingForm.rating > 0 && (
                                                        <Badge bg={getRatingColor(ratingForm.rating)}>
                                                            {ratingForm.rating}/5 - {getRatingText(ratingForm.rating)}
                                                        </Badge>
                                                    )}
                                                </div>
                                            </div>
                                        </Form.Group>

                                        {/* Detailed Ratings */}
                                        <Form.Group className="mb-4">
                                            <Form.Label><h6>Detailed Assessment</h6></Form.Label>
                                            
                                            <div className="mb-3">
                                                <div className="d-flex justify-content-between">
                                                    <span>Content Understanding:</span>
                                                    <span>{ratingForm.understanding}/5</span>
                                                </div>
                                                <Form.Range
                                                    min="1"
                                                    max="5"
                                                    value={ratingForm.understanding}
                                                    onChange={(e) => setRatingForm({...ratingForm, understanding: parseInt(e.target.value)})}
                                                />
                                                <small className="text-muted">How well did you understand the content?</small>
                                            </div>

                                            <div className="mb-3">
                                                <div className="d-flex justify-content-between">
                                                    <span>Lecturer Preparation:</span>
                                                    <span>{ratingForm.preparation}/5</span>
                                                </div>
                                                <Form.Range
                                                    min="1"
                                                    max="5"
                                                    value={ratingForm.preparation}
                                                    onChange={(e) => setRatingForm({...ratingForm, preparation: parseInt(e.target.value)})}
                                                />
                                                <small className="text-muted">How well prepared was the lecturer?</small>
                                            </div>

                                            <div className="mb-3">
                                                <div className="d-flex justify-content-between">
                                                    <span>Communication Skills:</span>
                                                    <span>{ratingForm.communication}/5</span>
                                                </div>
                                                <Form.Range
                                                    min="1"
                                                    max="5"
                                                    value={ratingForm.communication}
                                                    onChange={(e) => setRatingForm({...ratingForm, communication: parseInt(e.target.value)})}
                                                />
                                                <small className="text-muted">How effective was the communication?</small>
                                            </div>
                                        </Form.Group>

                                        {/* Comments */}
                                        <Form.Group className="mb-4">
                                            <Form.Label><h6>Additional Comments</h6></Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={4}
                                                placeholder="Share your detailed feedback about this lecture. What went well? What could be improved?"
                                                value={ratingForm.comment}
                                                onChange={(e) => setRatingForm({...ratingForm, comment: e.target.value})}
                                            />
                                            <Form.Text className="text-muted">
                                                Your feedback helps improve teaching quality.
                                            </Form.Text>
                                        </Form.Group>

                                        <div className="text-center">
                                            <Button variant="success" size="lg" type="submit" className="px-5">
                                                📝 Submit Rating
                                            </Button>
                                        </div>
                                    </>
                                )}

                                {selectedLecture && isLectureRated(selectedLecture.id) && (
                                    <Alert variant="info" className="text-center">
                                        <h5>✅ Already Rated</h5>
                                        <p>You have already submitted a rating for this lecture.</p>
                                        <Button 
                                            variant="outline-primary" 
                                            onClick={() => setSelectedLecture(null)}
                                        >
                                            Rate Another Lecture
                                        </Button>
                                    </Alert>
                                )}
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={4}>
                    {/* Rating Statistics */}
                    <Card className="mb-4">
                        <Card.Header>
                            <h5>📊 My Rating Stats</h5>
                        </Card.Header>
                        <Card.Body>
                            <div className="text-center">
                                <h2 className="text-primary">{ratings.length}</h2>
                                <p className="text-muted">Lectures Rated</p>
                            </div>
                            {ratings.length > 0 && (
                                <>
                                    <hr />
                                    <div className="mb-3">
                                        <small>Average Overall Rating</small>
                                        <div className="d-flex align-items-center">
                                            <ProgressBar 
                                                now={(ratings.reduce((sum, r) => sum + r.overallRating, 0) / ratings.length) * 20} 
                                                variant="success" 
                                                style={{ flex: 1 }}
                                            />
                                            <span className="ms-2">
                                                {(ratings.reduce((sum, r) => sum + r.overallRating, 0) / ratings.length).toFixed(1)}/5
                                            </span>
                                        </div>
                                    </div>
                                </>
                            )}
                        </Card.Body>
                    </Card>

                    {/* Recent Ratings */}
                    <Card>
                        <Card.Header>
                            <h5>📝 Recent Ratings</h5>
                        </Card.Header>
                        <Card.Body style={{ maxHeight: '400px', overflowY: 'auto' }}>
                            {ratings.length === 0 ? (
                                <p className="text-muted text-center">No ratings submitted yet.</p>
                            ) : (
                                ratings.slice(-5).reverse().map(rating => (
                                    <Card key={rating.id} className="mb-3 border-0 bg-light">
                                        <Card.Body className="p-3">
                                            <div className="d-flex justify-content-between align-items-start">
                                                <div>
                                                    <h6 className="mb-1">{rating.course}</h6>
                                                    <small className="text-muted">{rating.lecturer}</small>
                                                    <br />
                                                    <small>{rating.date}</small>
                                                </div>
                                                <Badge bg={getRatingColor(rating.overallRating)}>
                                                    {rating.overallRating}/5
                                                </Badge>
                                            </div>
                                            <div className="mt-2">
                                                {renderStars(rating.overallRating)}
                                            </div>
                                        </Card.Body>
                                    </Card>
                                ))
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {/* Rating History Table */}
            {ratings.length > 0 && (
                <Card>
                    <Card.Header>
                        <h5>📋 My Rating History</h5>
                    </Card.Header>
                    <Card.Body>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Course</th>
                                    <th>Lecturer</th>
                                    <th>Topic</th>
                                    <th>Overall</th>
                                    <th>Understanding</th>
                                    <th>Preparation</th>
                                    <th>Communication</th>
                                    <th>Comment</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ratings.map(rating => (
                                    <tr key={rating.id}>
                                        <td>{rating.date}</td>
                                        <td>
                                            <strong>{rating.course}</strong>
                                            <br />
                                            <small>{rating.courseName}</small>
                                        </td>
                                        <td>{rating.lecturer}</td>
                                        <td>{rating.topic}</td>
                                        <td>
                                            <Badge bg={getRatingColor(rating.overallRating)}>
                                                {rating.overallRating}/5
                                            </Badge>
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
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </Card.Body>
                </Card>
            )}
        </div>
    );
};

export default StudentRating;