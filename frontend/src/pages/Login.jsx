import React, { useState } from 'react';
import { Form, Button, Card, Alert, Container, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            // For demo purposes - in real app, this would be an API call
            const demoUsers = {
                'lecturer@luct.ac.ls': { password: 'password', role: 'lecturer', name: 'Sir Tsekiso Thokoana' },
                'student@luct.ac.ls': { password: 'password', role: 'student', name: 'Student User' },
                'principal@luct.ac.ls': { password: 'password', role: 'principal_lecturer', name: 'Principal Lecturer' },
                'program@luct.ac.ls': { password: 'password', role: 'program_leader', name: 'Program Leader' }
            };

            if (demoUsers[formData.email] && demoUsers[formData.email].password === formData.password) {
                const user = {
                    email: formData.email,
                    role: demoUsers[formData.email].role,
                    name: demoUsers[formData.email].name,
                    token: 'demo-token-' + Date.now()
                };
                
                localStorage.setItem('user', JSON.stringify(user));
                localStorage.setItem('token', user.token);
                
                navigate('/');
            } else {
                setError('Invalid email or password');
            }

            // Actual API call would look like this:
            // const response = await axios.post('http://localhost:5000/api/auth/login', formData);
            // localStorage.setItem('user', JSON.stringify(response.data.user));
            // localStorage.setItem('token', response.data.token);
            // navigate('/');

        } catch (error) {
            setError('Login failed. Please try again.');
        }
        setLoading(false);
    };

    return (
        <Container className="mt-5">
            <Row className="justify-content-center">
                <Col md={6} lg={4}>
                    <Card>
                        <Card.Header>
                            <h4 className="text-center mb-0">LUCT Login</h4>
                        </Card.Header>
                        <Card.Body>
                            {error && <Alert variant="danger">{error}</Alert>}
                            
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        required
                                    />
                                </Form.Group>

                                <div className="d-grid">
                                    <Button 
                                        variant="primary" 
                                        type="submit" 
                                        disabled={loading}
                                    >
                                        {loading ? 'Logging in...' : 'Login'}
                                    </Button>
                                </div>
                            </Form>

                            <div className="mt-4">
                                <h6>Demo Accounts:</h6>
                                <small className="text-muted">
                                    <div>lecturer@luct.ac.ls / password</div>
                                    <div>student@luct.ac.ls / password</div>
                                    <div>principal@luct.ac.ls / password</div>
                                    <div>program@luct.ac.ls / password</div>
                                </small>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Login;