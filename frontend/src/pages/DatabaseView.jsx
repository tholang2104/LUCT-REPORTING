import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Table, 
  Badge, 
  Row, 
  Col, 
  Button, 
  Alert, 
  Spinner 
} from 'react-bootstrap';
import axios from 'axios';

const DatabaseView = () => {
    const [activeTable, setActiveTable] = useState('reports');
    const [tableData, setTableData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const API_BASE_URL = 'http://localhost:5000/api';

    const tables = {
        reports: 'Reports',
        classes: 'Classes',
        courses: 'Courses',
        ratings: 'Ratings',
        users: 'Users',
        faculties: 'Faculties',
        'all-data': 'All Tables Combined'
    };

    useEffect(() => {
        fetchTableData(activeTable);
    }, [activeTable]);

    const fetchTableData = async (tableName) => {
        setLoading(true);
        setError('');
        try {
            let endpoint = '';
            switch(tableName) {
                case 'reports': endpoint = '/reports'; break;
                case 'classes': endpoint = '/classes'; break;
                case 'courses': endpoint = '/courses'; break;
                case 'ratings': endpoint = '/ratings'; break;
                case 'users': endpoint = '/users'; break;
                case 'faculties': endpoint = '/faculties'; break;
                case 'all-data': endpoint = '/database/all-data'; break;
                default: endpoint = '/reports';
            }

            const response = await axios.get(`${API_BASE_URL}${endpoint}`);
            setTableData(response.data);
        } catch (error) {
            console.error('Error fetching data:', error);
            setError(`Failed to fetch data from ${tables[tableName]} table: ${error.message}`);
            setTableData([]);
        }
        setLoading(false);
    };

    const refreshTable = () => {
        fetchTableData(activeTable);
    };

    const formatValue = (value, column) => {
        if (value === null || value === undefined) return '-';
        
        if (typeof value === 'boolean') return value.toString();
        
        if (typeof value === 'string' && value.length > 100) {
            return value.substring(0, 100) + '...';
        }
        
        if (column.includes('date') || column.includes('time')) {
            try {
                return new Date(value).toLocaleString();
            } catch {
                return value;
            }
        }
        
        return value;
    };

    const renderTableContent = () => {
        if (loading) {
            return (
                <div className="text-center py-4">
                    <Spinner animation="border" role="status" className="me-2" />
                    Loading data from {tables[activeTable]} table...
                </div>
            );
        }

        if (error) {
            return (
                <Alert variant="danger">
                    <strong>Error:</strong> {error}
                </Alert>
            );
        }

        if (tableData.length === 0) {
            return (
                <div className="text-center py-4 text-muted">
                    <i>No data found in {tables[activeTable]} table</i>
                </div>
            );
        }

        // Filter out sensitive columns and get all unique columns from all rows
        const columns = [...new Set(tableData.flatMap(row => Object.keys(row)))]
            .filter(col => !col.toLowerCase().includes('password'))
            .sort();

        return (
            <div className="table-responsive" style={{ maxHeight: '600px' }}>
                <Table striped bordered hover size="sm">
                    <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 1 }}>
                        <tr>
                            <th>#</th>
                            {columns.map(column => (
                                <th key={column} style={{ textTransform: 'capitalize' }}>
                                    {column.replace(/_/g, ' ')}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {tableData.map((row, index) => (
                            <tr key={index}>
                                <td className="text-muted">{index + 1}</td>
                                {columns.map(column => (
                                    <td key={column} title={String(row[column] || '')}>
                                        {formatValue(row[column], column)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        );
    };

    return (
        <div className="container-fluid mt-4">
            <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                    <div>
                        <h3>🗃️ Database Tables View</h3>
                        <p className="mb-0 text-muted">Live data from MySQL database</p>
                    </div>
                    <Button 
                        variant="success" 
                        size="sm"
                        onClick={refreshTable}
                        disabled={loading}
                    >
                        ↻ Refresh
                    </Button>
                </Card.Header>
                <Card.Body>
                    {/* Table Selection */}
                    <Row className="mb-4">
                        <Col>
                            <div className="d-flex flex-wrap gap-2">
                                {Object.entries(tables).map(([key, label]) => (
                                    <Button
                                        key={key}
                                        variant={activeTable === key ? 'primary' : 'outline-primary'}
                                        onClick={() => setActiveTable(key)}
                                        size="sm"
                                    >
                                        {label}
                                    </Button>
                                ))}
                            </div>
                        </Col>
                    </Row>

                    {/* Table Info */}
                    <Row className="mb-3">
                        <Col>
                            <Badge bg="info">
                                Showing: {tables[activeTable]} table ({tableData.length} records)
                            </Badge>
                        </Col>
                    </Row>

                    {/* Table Content */}
                    {renderTableContent()}
                </Card.Body>
            </Card>
        </div>
    );
};

export default DatabaseView;