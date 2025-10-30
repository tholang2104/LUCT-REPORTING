import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Row, Col, Alert, Badge, Table, ProgressBar } from 'react-bootstrap';
import axios from 'axios';

const StudentRatingView = () => {
    const [ratings, setRatings] = useState([]);
    const [availableLectures, setAvailableLectures] = useState([]);
    const [selectedLecture, setSelectedLecture] = useState(null);
    const [ratingForm, setRatingForm] = useState({
        rating_value: 0,
        understanding_rating: 3,
        preparation_rating: 3,
        communication_rating: 3,
        comment: ''
    });
    const [message, setMessage] = useState('');
    const [activeTab, setActiveTab] = useState('rate'); // 'rate' or 'history'

    const API_BASE_URL = 'http://localhost:5000/api';

    useEffect(() => {
        fetchAvailableLectures();
        fetchMyRatings();
    }, []);

    const fetchAvailableLectures = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/reports`);
            setAvailableLectures(response.data);
        } catch (error) {
            console.error('Error fetching lectures:', error);
            // Mock data for demo
            setAvailableLectures([
                {
                    id: 1,
                    course_code: 'DIWA2110',
                    course_name: 'Web Application Development',
                    lecturer_name: 'Dr. John Smith',
                    class_name: 'IT Year 1 Group A',
                    date_of_lecture: '2024-03-15',
                    topic_taught: 'React Components and Props',
                    venue: 'Room 101'
                },
                {
                    id: 2,
                    course_code: 'DIDB2105',
                    course_name: 'Database Management Systems',
                    lecturer_name: 'Dr. Sarah Johnson',
                    class_name: 'BIT Year 2 Group B',
                    date_of_lecture: '2024-03-14',
                    topic_taught: 'SQL Queries and Joins',
                    venue: 'Lab 205'
                }
            ]);
        }
    };

    const fetchMyRatings = async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/ratings`);
            setRatings(response.data);
        } catch (error) {
            console.error('Error fetching ratings:', error);
            // Load from localStorage as fallback
            const savedRatings = JSON.parse(localStorage.getItem('studentRatings') || '[]');
            setRatings(savedRatings);
        }
    };

    const handleRatingSubmit = async (e) => {
        e.preventDefault();
        if (!selectedLecture || ratingForm.rating_value === 0) {
            alert('Please select a lecture and provide an overall rating');
            return;
        }

        try {
            const ratingData = {
                report_id: selectedLecture.id,
                ...ratingForm
            };

            const response = await axios.post(`${API_BASE_URL}/ratings`, ratingData);
            setMessage('✅ Rating submitted successfully!');
            
            // Reset form
            setRatingForm({
                rating_value: 0,
                understanding_rating: 3,
                preparation_rating: 3,
                communication_rating: 3,
                comment: ''
            });
            setSelectedLecture(null);
            
            // Refresh ratings
            fetchMyRatings();
            setActiveTab('history');
            
        } catch (error) {
            console.error('Error submitting rating:', error);
            // Fallback to localStorage
            const newRating = {
                id: Date.now(),
                report_id: selectedLecture.id,
                ...selectedLecture,
                ...ratingForm,
                submittedAt: new Date().toISOString()
            };

            const updatedRatings = [...ratings, newRating];
            setRatings(updatedRatings);
            localStorage.setItem('studentRatings', JSON.stringify(updatedRatings));
            setMessage('✅ Rating submitted successfully! (Local Storage)');
            setRatingForm({
                rating_value: 0,
                understanding_rating: 3,
                preparation_rating: 3,
                communication_rating: 3,
                comment: ''
            });
            setSelectedLecture(null);
            setActiveTab('history');
        }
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
                            fontSize: interactive ? '28px' : '18px',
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

    const isLectureRated = (lectureId) => {
        return ratings.some(rating => rating.report_id === lectureId);
    };

    const getAverageRating = () => {
        if (ratings.length === 0) return 0;
        const total = ratings.reduce((sum, r) => sum + (r.rating_value || r.overallRating || 0), 0);
        return (total / ratings.length).toFixed(1);
    };

    return (
        <div className="container-fluid mt-4">
            <Card>
                <Card.Header>
                    <div className="d-flex justify-content-between align-items-center">
                        <h3>⭐ Student Rating System</h3>
                        <div>
                            <Button 
                                variant={activeTab === 'rate' ? 'primary' : 'outline-primary'}
                                onClick={() => setActiveTab('rate')}
                                className="me-2"
                            >
                                Rate Lectures
                            </Button>
                            <Button 
                                variant={activeTab === 'history' ? 'primary' : 'outline-primary'}
                                onClick={() => setActiveTab('history')}
                            >
                                My Rating History
                            </Button>
                        </div>
                    </div>
                </Card.Header>
                <Card.Body>
                    {message && <Alert variant="success">{message}</Alert>}

                    {activeTab === 'rate' && (
                        <Row>
                            <Col lg={8}>
                                <Card className="mb-4">
                                    <Card.Header className="bg-primary text-white">
                                        <h5>📝 Rate a Lecture</h5>
                                    </Card.Header>
                                    <Card.Body>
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
                                                            {lecture.course_code} - {lecture.lecturer_name} ({lecture.date_of_lecture}) 
                                                            {isLectureRated(lecture.id) && ' - Already Rated'}
                                                        </option>
                                                    ))}
                                                </Form.Select>
                                            </Form.Group>

                                            {selectedLecture && !isLectureRated(selectedLecture.id) && (
                                                <>
                                                    <Card className="mb-4 bg-light">
                                                        <Card.Body>
                                                            <h6>📚 Lecture Details</h6>
                                                            <Row>
                                                                <Col md={6}>
                                                                    <p><strong>Course:</strong> {selectedLecture.course_name}</p>
                                                                    <p><strong>Lecturer:</strong> {selectedLecture.lecturer_name}</p>
                                                                    <p><strong>Class:</strong> {selectedLecture.class_name}</p>
                                                                </Col>
                                                                <Col md={6}>
                                                                    <p><strong>Date:</strong> {selectedLecture.date_of_lecture}</p>
                                                                    <p><strong>Topic:</strong> {selectedLecture.topic_taught}</p>
                                                                    <p><strong>Venue:</strong> {selectedLecture.venue}</p>
                                                                </Col>
                                                            </Row>
                                                        </Card.Body>
                                                    </Card>

                                                    <Form.Group className="mb-4">
                                                        <Form.Label><h6>Overall Rating</h6></Form.Label>
                                                        <div className="text-center">
                                                            {renderStars(ratingForm.rating_value, true, (star) => 
                                                                setRatingForm({...ratingForm, rating_value: star})
                                                            )}
                                                            <div className="mt-2">
                                                                {ratingForm.rating_value > 0 && (
                                                                    <Badge bg={getRatingColor(ratingForm.rating_value)}>
                                                                        {ratingForm.rating_value}/5
                                                                    </Badge>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </Form.Group>

                                                    <Form.Group className="mb-4">
                                                        <Form.Label><h6>Detailed Assessment</h6></Form.Label>
                                                        <Row>
                                                            <Col md={4}>
                                                                <Form.Label>Understanding</Form.Label>
                                                                <Form.Select
                                                                    value={ratingForm.understanding_rating}
                                                                    onChange={(e) => setRatingForm({...ratingForm, understanding_rating: parseInt(e.target.value)})}
                                                                >
                                                                    {[1,2,3,4,5].map(num => (
                                                                        <option key={num} value={num}>{num} - {num === 1 ? 'Poor' : num === 5 ? 'Excellent' : 'Average'}</option>
                                                                    ))}
                                                                </Form.Select>
                                                            </Col>
                                                            <Col md={4}>
                                                                <Form.Label>Preparation</Form.Label>
                                                                <Form.Select
                                                                    value={ratingForm.preparation_rating}
                                                                    onChange={(e) => setRatingForm({...ratingForm, preparation_rating: parseInt(e.target.value)})}
                                                                >
                                                                    {[1,2,3,4,5].map(num => (
                                                                        <option key={num} value={num}>{num} - {num === 1 ? 'Poor' : num === 5 ? 'Excellent' : 'Average'}</option>
                                                                    ))}
                                                                </Form.Select>
                                                            </Col>
                                                            <Col md={4}>
                                                                <Form.Label>Communication</Form.Label>
                                                                <Form.Select
                                                                    value={ratingForm.communication_rating}
                                                                    onChange={(e) => setRatingForm({...ratingForm, communication_rating: parseInt(e.target.value)})}
                                                                >
                                                                    {[1,2,3,4,5].map(num => (
                                                                        <option key={num} value={num}>{num} - {num === 1 ? 'Poor' : num === 5 ? 'Excellent' : 'Average'}</option>
                                                                    ))}
                                                                </Form.Select>
                                                            </Col>
                                                        </Row>
                                                    </Form.Group>

                                                    <Form.Group className="mb-4">
                                                        <Form.Label><h6>Additional Comments</h6></Form.Label>
                                                        <Form.Control
                                                            as="textarea"
                                                            rows={3}
                                                            placeholder="Share your feedback about this lecture..."
                                                            value={ratingForm.comment}
                                                            onChange={(e) => setRatingForm({...ratingForm, comment: e.target.value})}
                                                        />
                                                    </Form.Group>

                                                    <div className="text-center">
                                                        <Button variant="success" size="lg" type="submit" className="px-5">
                                                            📝 Submit Rating
                                                        </Button>
                                                    </div>
                                                </>
                                            )}
                                        </Form>
                                    </Card.Body>
                                </Card>
                            </Col>

                            <Col lg={4}>
                                <Card className="mb-4">
                                    <Card.Header>
                                        <h6>📊 My Rating Stats</h6>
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
                                                            now={(getAverageRating() / 5) * 100} 
                                                            variant="success" 
                                                            style={{ flex: 1 }}
                                                        />
                                                        <span className="ms-2">
                                                            {getAverageRating()}/5
                                                        </span>
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </Card.Body>
                                </Card>

                                <Card>
                                    <Card.Header>
                                        <h6>📋 Recent Ratings</h6>
                                    </Card.Header>
                                    <Card.Body style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                        {ratings.length === 0 ? (
                                            <p className="text-muted text-center">No ratings submitted yet.</p>
                                        ) : (
                                            ratings.slice(-3).reverse().map(rating => (
                                                <Card key={rating.id} className="mb-2 border-0 bg-light">
                                                    <Card.Body className="p-2">
                                                        <div className="d-flex justify-content-between align-items-start">
                                                            <div>
                                                                <small><strong>{rating.course_code || rating.course}</strong></small>
                                                                <br />
                                                                <small className="text-muted">{rating.lecturer_name || rating.lecturer}</small>
                                                            </div>
                                                            <Badge bg={getRatingColor(rating.rating_value || rating.overallRating)}>
                                                                {rating.rating_value || rating.overallRating}/5
                                                            </Badge>
                                                        </div>
                                                    </Card.Body>
                                                </Card>
                                            ))
                                        )}
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    )}

                    {activeTab === 'history' && (
                        <Card>
                            <Card.Header>
                                <h5>📋 My Rating History</h5>
                            </Card.Header>
                            <Card.Body>
                                {ratings.length === 0 ? (
                                    <div className="text-center text-muted py-4">
                                        <h5>No ratings yet</h5>
                                        <p>Start rating lectures to see your history here.</p>
                                    </div>
                                ) : (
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
                                                    <td>{rating.date_of_lecture || rating.date}</td>
                                                    <td>
                                                        <strong>{rating.course_code || rating.course}</strong>
                                                        <br />
                                                        <small>{rating.course_name}</small>
                                                    </td>
                                                    <td>{rating.lecturer_name || rating.lecturer}</td>
                                                    <td>{rating.topic_taught || rating.topic}</td>
                                                    <td>
                                                        <Badge bg={getRatingColor(rating.rating_value || rating.overallRating)}>
                                                            {rating.rating_value || rating.overallRating}/5
                                                        </Badge>
                                                        {renderStars(rating.rating_value || rating.overallRating)}
                                                    </td>
                                                    <td>{rating.understanding_rating || rating.understanding}/5</td>
                                                    <td>{rating.preparation_rating || rating.preparation}/5</td>
                                                    <td>{rating.communication_rating || rating.communication}/5</td>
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
                    )}
                </Card.Body>
            </Card>
        </div>
    );
};

export default StudentRatingView;