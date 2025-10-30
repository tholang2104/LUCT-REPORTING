import React, { useState, useMemo } from 'react';
import { Row, Col, Form, Button, InputGroup, Table, Badge, Spinner, Alert } from 'react-bootstrap';
import FunctionModal from './FunctionModal';

const FunctionsTab = ({ functions, tables, onFunctionsUpdate, loading, error }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('all');
    const [tableFilter, setTableFilter] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [editingFunction, setEditingFunction] = useState(null);

    const filteredFunctions = useMemo(() => {
        return functions.filter(func => {
            const matchesSearch = func.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                func.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesType = typeFilter === 'all' || func.type === typeFilter;
            const matchesTable = tableFilter === 'all' || func.table === tableFilter;
            return matchesSearch && matchesType && matchesTable;
        });
    }, [functions, searchTerm, typeFilter, tableFilter]);

    const handleAddFunction = () => {
        setEditingFunction(null);
        setShowModal(true);
    };

    const handleEditFunction = (func) => {
        setEditingFunction(func);
        setShowModal(true);
    };

    const handleDeleteFunction = (functionId) => {
        const updatedFunctions = functions.filter(f => f.id !== functionId);
        onFunctionsUpdate(updatedFunctions);
    };

    const handleSaveFunction = (functionData) => {
        let updatedFunctions;
        if (editingFunction) {
            updatedFunctions = functions.map(f => 
                f.id === editingFunction.id ? { ...functionData, id: editingFunction.id } : f
            );
        } else {
            const newFunction = {
                ...functionData,
                id: Date.now(),
                status: 'Active',
                created: new Date().toISOString().split('T')[0]
            };
            updatedFunctions = [...functions, newFunction];
        }
        onFunctionsUpdate(updatedFunctions);
        setShowModal(false);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'success';
            case 'Inactive': return 'secondary';
            case 'Testing': return 'warning';
            case 'Error': return 'danger';
            default: return 'primary';
        }
    };

    const getTypeColor = (type) => {
        switch (type) {
            case 'Calculation': return 'info';
            case 'Validation': return 'warning';
            case 'Transformation': return 'primary';
            case 'Trigger': return 'success';
            default: return 'secondary';
        }
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
                <p className="mt-2">Loading functions...</p>
            </div>
        );
    }

    if (error) {
        return (
            <Alert variant="danger">
                <Alert.Heading>Error Loading Functions</Alert.Heading>
                <p>{error}</p>
            </Alert>
        );
    }

    return (
        <>
            {/* Filters and Controls */}
            <Row className="mb-4">
                <Col md={3}>
                    <InputGroup>
                        <Form.Control
                            type="text"
                            placeholder="Search functions..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </InputGroup>
                </Col>
                <Col md={2}>
                    <Form.Select
                        value={typeFilter}
                        onChange={(e) => setTypeFilter(e.target.value)}
                    >
                        <option value="all">All Types</option>
                        <option value="Calculation">Calculation</option>
                        <option value="Validation">Validation</option>
                        <option value="Transformation">Transformation</option>
                        <option value="Trigger">Trigger</option>
                    </Form.Select>
                </Col>
                <Col md={2}>
                    <Form.Select
                        value={tableFilter}
                        onChange={(e) => setTableFilter(e.target.value)}
                    >
                        <option value="all">All Tables</option>
                        {tables.map(table => (
                            <option key={table.id} value={table.name}>{table.name}</option>
                        ))}
                    </Form.Select>
                </Col>
                <Col md={3}>
                    <Button 
                        variant="outline-secondary" 
                        onClick={() => {
                            setSearchTerm('');
                            setTypeFilter('all');
                            setTableFilter('all');
                        }}
                    >
                        Clear Filters
                    </Button>
                </Col>
                <Col md={2} className="text-end">
                    <Button variant="success" onClick={handleAddFunction}>
                        + Add Function
                    </Button>
                </Col>
            </Row>

            {/* Statistics */}
            <Row className="mb-3">
                <Col>
                    <div className="d-flex gap-3 flex-wrap">
                        <Badge bg="success">Active: {functions.filter(f => f.status === 'Active').length}</Badge>
                        <Badge bg="secondary">Inactive: {functions.filter(f => f.status === 'Inactive').length}</Badge>
                        <Badge bg="warning">Testing: {functions.filter(f => f.status === 'Testing').length}</Badge>
                        <Badge bg="info">Calculations: {functions.filter(f => f.type === 'Calculation').length}</Badge>
                        <Badge bg="primary">Validations: {functions.filter(f => f.type === 'Validation').length}</Badge>
                    </div>
                </Col>
            </Row>

            {/* Functions Table */}
            <div className="table-responsive" style={{ maxHeight: '60vh' }}>
                <Table striped bordered hover size="sm">
                    <thead style={{ position: 'sticky', top: 0, backgroundColor: 'white', zIndex: 10 }}>
                        <tr>
                            <th>#</th>
                            <th>Function Name</th>
                            <th>Table</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Description</th>
                            <th>Created</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredFunctions.map((func, index) => (
                            <tr key={func.id}>
                                <td>{index + 1}</td>
                                <td><strong>{func.name}</strong></td>
                                <td>{func.table}</td>
                                <td>
                                    <Badge bg={getTypeColor(func.type)}>{func.type}</Badge>
                                </td>
                                <td>
                                    <Badge bg={getStatusColor(func.status)}>{func.status}</Badge>
                                </td>
                                <td>
                                    <small title={func.description}>
                                        {func.description.length > 30 ? 
                                            `${func.description.substring(0, 30)}...` : func.description
                                        }
                                    </small>
                                </td>
                                <td>{func.created}</td>
                                <td>
                                    <div className="d-flex gap-1">
                                        <Button 
                                            variant="outline-primary" 
                                            size="sm"
                                            onClick={() => handleEditFunction(func)}
                                        >
                                            ✏️
                                        </Button>
                                        <Button 
                                            variant="outline-success" 
                                            size="sm"
                                            title="Test Function"
                                        >
                                            🧪
                                        </Button>
                                        <Button 
                                            variant="outline-danger" 
                                            size="sm"
                                            onClick={() => handleDeleteFunction(func.id)}
                                        >
                                            🗑️
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>

            {filteredFunctions.length === 0 && (
                <div className="text-center text-muted py-5">
                    <h5>No functions found</h5>
                    <p>
                        {searchTerm || typeFilter !== 'all' || tableFilter !== 'all'
                            ? 'Try adjusting your search or filters' 
                            : 'Create functions to add logic to your tables'
                        }
                    </p>
                    <Button variant="success" onClick={handleAddFunction}>
                        + Add New Function
                    </Button>
                </div>
            )}

            {/* Summary */}
            <div className="d-flex justify-content-between align-items-center mt-4">
                <small className="text-muted">
                    Showing {filteredFunctions.length} of {functions.length} functions
                </small>
                <div>
                    <Button variant="outline-primary" size="sm" className="me-2">
                        Export Functions
                    </Button>
                    <Button variant="outline-secondary" size="sm">
                        Import Functions
                    </Button>
                </div>
            </div>

            <FunctionModal 
                show={showModal}
                onHide={() => setShowModal(false)}
                func={editingFunction}
                tables={tables}
                onSave={handleSaveFunction}
            />
        </>
    );
};

export default FunctionsTab;
