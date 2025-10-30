import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, InputGroup, Row, Col } from 'react-bootstrap';

const TableModal = ({ show, onHide, table, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        columns: ['']
    });

    useEffect(() => {
        if (table) {
            setFormData({
                name: table.name,
                description: table.description,
                columns: [...table.columns]
            });
        } else {
            setFormData({
                name: '',
                description: '',
                columns: ['']
            });
        }
    }, [table, show]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const cleanedColumns = formData.columns.filter(col => col.trim() !== '');
        if (formData.name.trim() && cleanedColumns.length > 0) {
            onSave({
                ...formData,
                columns: cleanedColumns
            });
        }
    };

    const addColumn = () => {
        setFormData({
            ...formData,
            columns: [...formData.columns, '']
        });
    };

    const updateColumn = (index, value) => {
        const newColumns = [...formData.columns];
        newColumns[index] = value;
        setFormData({ ...formData, columns: newColumns });
    };

    const removeColumn = (index) => {
        const newColumns = formData.columns.filter((_, i) => i !== index);
        setFormData({ ...formData, columns: newColumns });
    };

    const isValid = formData.name.trim() && 
                   formData.columns.filter(col => col.trim()).length > 0;

    return (
        <Modal show={show} onHide={onHide} size="lg">
            <Modal.Header closeButton>
                <Modal.Title>{table ? 'Edit Table' : 'Add New Table'}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Table Name *</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Enter table name"
                                    required
                                />
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Description</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Brief description"
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                    
                    <Form.Group className="mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                            <Form.Label>Columns *</Form.Label>
                            <Button variant="outline-primary" size="sm" onClick={addColumn}>
                                + Add Column
                            </Button>
                        </div>
                        {formData.columns.map((column, index) => (
                            <InputGroup key={index} className="mb-2">
                                <Form.Control
                                    type="text"
                                    value={column}
                                    onChange={(e) => updateColumn(index, e.target.value)}
                                    placeholder={`Column ${index + 1} name`}
                                />
                                {formData.columns.length > 1 && (
                                    <Button 
                                        variant="outline-danger" 
                                        onClick={() => removeColumn(index)}
                                    >
                                        Remove
                                    </Button>
                                )}
                            </InputGroup>
                        ))}
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={onHide}>
                        Cancel
                    </Button>
                    <Button 
                        variant="primary" 
                        type="submit"
                        disabled={!isValid}
                    >
                        {table ? 'Update Table' : 'Create Table'}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default TableModal;
