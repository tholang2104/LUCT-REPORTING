import React, { useState, useEffect } from 'react';
import { Card, Nav, Tab, Badge } from 'react-bootstrap';
import TablesTab from '../components/TableFunctionManager/TablesTab';
import FunctionsTab from '../components/TableFunctionManager/FunctionsTab';

const TableFunctionManager = () => {
    const [activeTab, setActiveTab] = useState('tables');
    const [tables, setTables] = useState([]);
    const [functions, setFunctions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            // Simulate API call - replace with actual API endpoints
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Mock data - replace with actual API calls
            setTables([
                { 
                    id: 1, 
                    name: 'Students', 
                    columns: ['ID', 'Name', 'Email', 'Course', 'Registration_Date'], 
                    status: 'Empty', 
                    created: '2024-03-15',
                    description: 'Student information and enrollment data'
                },
                { 
                    id: 2, 
                    name: 'Courses', 
                    columns: ['Code', 'Name', 'Credits', 'Lecturer', 'Department'], 
                    status: 'Empty', 
                    created: '2024-03-14',
                    description: 'Course catalog and details'
                },
                { 
                    id: 3, 
                    name: 'Attendance', 
                    columns: ['Student_ID', 'Course_Code', 'Date', 'Status', 'Week'], 
                    status: 'Empty', 
                    created: '2024-03-13',
                    description: 'Daily attendance tracking'
                }
            ]);

            setFunctions([
                { 
                    id: 1, 
                    name: 'calculateAttendanceRate', 
                    table: 'Attendance', 
                    type: 'Calculation', 
                    status: 'Active', 
                    created: '2024-03-15',
                    description: 'Calculate attendance percentage for students',
                    code: 'function calculateAttendanceRate(studentId, courseCode) {\n  // Calculate attendance rate logic\n  return attendanceRate;\n}'
                },
                { 
                    id: 2, 
                    name: 'validateEmail', 
                    table: 'Students', 
                    type: 'Validation', 
                    status: 'Active', 
                    created: '2024-03-14',
                    description: 'Validate student email format',
                    code: 'function validateEmail(email) {\n  const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n  return regex.test(email);\n}'
                }
            ]);
        } catch (error) {
            console.error('Error fetching data:', error);
            setError('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleTableUpdate = (updatedTables) => {
        setTables(updatedTables);
    };

    const handleFunctionUpdate = (updatedFunctions) => {
        setFunctions(updatedFunctions);
    };

    return (
        <div className="container-fluid mt-4">
            <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <h3>Table & Function Manager</h3>
                    <div className="d-flex gap-2">
                        <Badge bg="primary">Tables: {tables.length}</Badge>
                        <Badge bg="success">Functions: {functions.length}</Badge>
                    </div>
                </Card.Header>
                <Card.Body>
                    <Tab.Container activeKey={activeTab} onSelect={setActiveTab}>
                        <Nav variant="tabs" className="mb-4">
                            <Nav.Item>
                                <Nav.Link eventKey="tables">
                                    Tables
                                    <Badge bg="primary" className="ms-2">{tables.length}</Badge>
                                </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link eventKey="functions">
                                    Functions
                                    <Badge bg="success" className="ms-2">{functions.length}</Badge>
                                </Nav.Link>
                            </Nav.Item>
                        </Nav>

                        <Tab.Content>
                            <Tab.Pane eventKey="tables">
                                <TablesTab 
                                    tables={tables}
                                    onTablesUpdate={handleTableUpdate}
                                    loading={loading}
                                    error={error}
                                />
                            </Tab.Pane>
                            <Tab.Pane eventKey="functions">
                                <FunctionsTab 
                                    functions={functions}
                                    tables={tables}
                                    onFunctionsUpdate={handleFunctionUpdate}
                                    loading={loading}
                                    error={error}
                                />
                            </Tab.Pane>
                        </Tab.Content>
                    </Tab.Container>
                </Card.Body>
            </Card>
        </div>
    );
};

export default TableFunctionManager;
