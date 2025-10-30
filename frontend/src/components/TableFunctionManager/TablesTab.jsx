import React, { useState, useMemo } from 'react';
import { Row, Col, Form, Button, InputGroup, Badge, Spinner, Alert } from 'react-bootstrap';
import TableCard from './TableCard';
import TableModal from './TableModal';

const TablesTab = ({ tables, onTablesUpdate, loading, error }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [editingTable, setEditingTable] = useState(null);

    const filteredTables = useMemo(() => {
        return tables.filter(table => {
            const matchesSearch = table.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                table.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === 'all' || table.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [tables, searchTerm, statusFilter]);

    const handleAddTable = () => {
        setEditingTable(null);
        setShowModal(true);
    };

    const handleEditTable = (table) => {
        setEditingTable(table);
        setShowModal(true);
    };

    const handleDeleteTable = (tableId) => {
        const updatedTables = tables.filter(t => t.id !== tableId);
        onTablesUpdate(updatedTables);
    };

    const handleSaveTable = (tableData) => {
        let updatedTables;
        if (editingTable) {
            updatedTables = tables.map(t => 
                t.id === editingTable.id ? { ...tableData, id: editingTable.id } : t
            );
        } else {
            const newTable = {
                ...tableData,
                id: Date.now(),
                status: 'Empty',
                created: new Date().toISOString().split('T')[0]
            };
            updatedTables = [...tables, newTable];
        }
        onTablesUpdate(updatedTables);
        setShowModal(false);
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
                <p className="mt-2">Loading tables...</p>
            </div>
        );
    }

    if (error) {
        return (
            <Alert variant="danger">
                <Alert.Heading>Error Loading Tables</Alert.Heading>
                <p>{error}</p>
            </Alert>
        );
    }

    return (
        <>
            {/* Filters and Controls */}
            <Row className="mb-4">
                <Col md={4}>
                    <InputGroup>
                        <Form.Control
                            type="text"
                            placeholder="Search tables..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </InputGroup>
                </Col>
                <Col md={3}>
                    <Form.Select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="all">All Status</option>
                        <option value="Empty">Empty</option>
                        <option value="Populated">Populated</option>
                        <option value="Archived">Archived</option>
                    </Form.Select>
                </Col>
                <Col md={3}>
                    <Button 
                        variant="outline-secondary" 
                        onClick={() => {
                            setSearchTerm('');
                            setStatusFilter('all');
                        }}
                    >
                        Clear Filters
                    </Button>
                </Col>
                <Col md={2} className="text-end">
                    <Button variant="primary" onClick={handleAddTable}>
                        + Add Table
                    </Button>
                </Col>
            </Row>

            {/* Statistics */}
            <Row className="mb-3">
                <Col>
                    <div className="d-flex gap-3 flex-wrap">
                        <Badge bg="warning">Empty: {tables.filter(t => t.status === 'Empty').length}</Badge>
                        <Badge bg="success">Populated: {tables.filter(t => t.status === 'Populated').length}</Badge>
                        <Badge bg="secondary">Archived: {tables.filter(t => t.status === 'Archived').length}</Badge>
                        <Badge bg="info">Total Columns: {tables.reduce((sum, t) => sum + t.columns.length, 0)}</Badge>
                    </div>
                </Col>
            </Row>

            {/* Tables Grid */}
            <Row>
                {filteredTables.map(table => (
                    <Col md={6} lg={4} key={table.id} className="mb-4">
                        <TableCard 
                            table={table}
                            onEdit={handleEditTable}
                            onDelete={handleDeleteTable}
                        />
                    </Col>
                ))}
            </Row>

            {filteredTables.length === 0 && (
                <div className="text-center text-muted py-5">
                    <h5>No tables found</h5>
                    <p>
                        {searchTerm || statusFilter !== 'all' 
                            ? 'Try adjusting your search or filters' 
                            : 'Create your first table to get started'
                        }
                    </p>
                    <Button variant="primary" onClick={handleAddTable}>
                        + Add New Table
                    </Button>
                </div>
            )}

            {/* Summary */}
            <div className="d-flex justify-content-between align-items-center mt-4">
                <small className="text-muted">
                    Showing {filteredTables.length} of {tables.length} tables
                </small>
                <div>
                    <Button variant="outline-primary" size="sm" className="me-2">
                        Export Schema
                    </Button>
                    <Button variant="outline-secondary" size="sm">
                        Import Tables
                    </Button>
                </div>
            </div>

            <TableModal 
                show={showModal}
                onHide={() => setShowModal(false)}
                table={editingTable}
                onSave={handleSaveTable}
            />
        </>
    );
};

export default TablesTab;
