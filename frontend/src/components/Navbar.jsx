import React, { useState } from 'react';
import { Navbar, Nav, Container, NavDropdown, Offcanvas } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

const NavigationBar = () => {
    const [showSidebar, setShowSidebar] = useState(false);
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        window.location.href = '/login';
    };

    const handleCloseSidebar = () => setShowSidebar(false);
    const handleShowSidebar = () => setShowSidebar(true);

    return (
        <>
            <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
                <Container>
                    <Navbar.Brand href="#" onClick={handleShowSidebar} style={{ cursor: 'pointer' }}>
                        ☰ LUCT Reporting System
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            {/* Main nav links can go here */}
                        </Nav>
                        <Nav>
                            {user.token ? (
                                <NavDropdown title={`Welcome, ${user.name}`} id="user-dropdown">
                                    <NavDropdown.Item disabled>
                                        Role: {user.role?.replace('_', ' ').toUpperCase()}
                                    </NavDropdown.Item>
                                    <NavDropdown.Divider />
                                    <NavDropdown.Item onClick={handleLogout}>
                                        Logout
                                    </NavDropdown.Item>
                                </NavDropdown>
                            ) : (
                                <LinkContainer to="/login">
                                    <Nav.Link>Login</Nav.Link>
                                </LinkContainer>
                            )}
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            {/* Sidebar Menu */}
            <Offcanvas show={showSidebar} onHide={handleCloseSidebar} style={{ width: '280px' }}>
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>LUCT Menu</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <Nav className="flex-column">
                        <LinkContainer to="/" onClick={handleCloseSidebar}>
                            <Nav.Link>🏠 Dashboard</Nav.Link>
                        </LinkContainer>

                        {/* Student Menu */}
                        {user.role === 'student' && (
                            <>
                                <Nav.Item className="sidebar-section">STUDENT</Nav.Item>
                                <LinkContainer to="/reports" onClick={handleCloseSidebar}>
                                    <Nav.Link>📋 View Reports</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/student-rating" onClick={handleCloseSidebar}>
                                    <Nav.Link>⭐ Rate Lectures</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/monitoring" onClick={handleCloseSidebar}>
                                    <Nav.Link>👁️ My Progress</Nav.Link>
                                </LinkContainer>
                            </>
                        )}

                        {/* Lecturer Menu */}
                        {user.role === 'lecturer' && (
                            <>
                                <Nav.Item className="sidebar-section">LECTURER</Nav.Item>
                                <LinkContainer to="/report-form" onClick={handleCloseSidebar}>
                                    <Nav.Link>📝 New Report</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/reports" onClick={handleCloseSidebar}>
                                    <Nav.Link>📋 My Reports</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/my-classes" onClick={handleCloseSidebar}>
                                    <Nav.Link>👨‍🏫 My Classes</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/monitoring" onClick={handleCloseSidebar}>
                                    <Nav.Link>📊 Monitoring</Nav.Link>
                                </LinkContainer>
                            </>
                        )}

                        {/* Principal Lecturer Menu */}
                        {user.role === 'principal_lecturer' && (
                            <>
                                <Nav.Item className="sidebar-section">PRINCIPAL LECTURER</Nav.Item>
                                <LinkContainer to="/courses" onClick={handleCloseSidebar}>
                                    <Nav.Link>📚 Courses</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/reports" onClick={handleCloseSidebar}>
                                    <Nav.Link>📋 Reports</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/ratings-view" onClick={handleCloseSidebar}>
                                    <Nav.Link>⭐ View Ratings</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/monitoring" onClick={handleCloseSidebar}>
                                    <Nav.Link>📈 Monitoring</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/classes" onClick={handleCloseSidebar}>
                                    <Nav.Link>👥 Classes</Nav.Link>
                                </LinkContainer>
                            </>
                        )}

                        {/* Program Leader Menu */}
                        {user.role === 'program_leader' && (
                            <>
                                <Nav.Item className="sidebar-section">PROGRAM LEADER</Nav.Item>
                                <LinkContainer to="/courses" onClick={handleCloseSidebar}>
                                    <Nav.Link>📚 Manage Courses</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/reports" onClick={handleCloseSidebar}>
                                    <Nav.Link>📋 All Reports</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/monitoring" onClick={handleCloseSidebar}>
                                    <Nav.Link>📊 Monitoring</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/classes" onClick={handleCloseSidebar}>
                                    <Nav.Link>👥 Classes</Nav.Link>
                                </LinkContainer>
                                <LinkContainer to="/lecturers" onClick={handleCloseSidebar}>
                                    <Nav.Link>👨‍🏫 Lecturers</Nav.Link>
                                </LinkContainer>
                            </>
                        )}

                        {/* Common Menu Items */}
                        <Nav.Item className="sidebar-section">GENERAL</Nav.Item>
                        <LinkContainer to="/comprehensive-reports" onClick={handleCloseSidebar}>
                            <Nav.Link>📄 All Reports</Nav.Link>
                        </LinkContainer>
                        <LinkContainer to="/analytics" onClick={handleCloseSidebar}>
                            <Nav.Link>📊 Analytics</Nav.Link>
                        </LinkContainer>
                          <LinkContainer to="/database-view" onClick={handleCloseSidebar}>
                        <Nav.Link>🗃️ Database View</Nav.Link>
                          </LinkContainer>
                          {/* Student Menu */}
                         <LinkContainer to="/student-ratings" onClick={handleCloseSidebar}>
                          <Nav.Link>⭐ Rate Lectures</Nav.Link>
                         </LinkContainer>

                         {/* Lecturer Menu */}
                         <LinkContainer to="/lecturer-ratings" onClick={handleCloseSidebar}>
                        <Nav.Link>⭐ My Ratings</Nav.Link>
                        </LinkContainer>

                          {/* Principal Lecturer Menu */}
                          <LinkContainer to="/prl-ratings" onClick={handleCloseSidebar}>
                          <Nav.Link>⭐ View Ratings</Nav.Link>
                            </LinkContainer>
                    </Nav>
                </Offcanvas.Body>
            </Offcanvas>
        </>
    );
};

export default NavigationBar;