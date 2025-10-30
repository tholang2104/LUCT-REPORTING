import React, { useState, useEffect, useCallback } from 'react';
import { Modal, Form, Button, Row, Col, Alert, Badge, Spinner } from 'react-bootstrap';

const FunctionModal = ({ show, onHide, func, tables = [], onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        table: '',
        type: 'Calculation',
        description: '',
        code: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [codeLines, setCodeLines] = useState(8);

    useEffect(() => {
        if (show) {
            setFormData({
                name: func?.name || '',
                table: func?.table || (tables.length > 0 ? tables[0].name : ''),
                type: func?.type || 'Calculation',
                description: func?.description || '',
                code: func?.code || ''
            });
            setErrors({});
            setIsSubmitting(false);
        }
    }, [func, show, tables]);

    useEffect(() => {
        const lines = formData.code.split('\n').length;
        setCodeLines(Math.max(8, Math.min(lines + 2, 20)));
    }, [formData.code]);

    const validateForm = useCallback(() => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Function name is required';
        } else if (!/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(formData.name.trim())) {
            newErrors.name = 'Function name must be a valid JavaScript identifier';
        }

        if (!formData.table) {
            newErrors.table = 'Please select a table';
        }

        if (!formData.description.trim()) {
            newErrors.description = 'Description is required';
        } else if (formData.description.trim().length < 10) {
            newErrors.description = 'Description must be at least 10 characters long';
        }

        if (formData.code.trim()) {
            try {
                new Function(`"use strict"; ${formData.code}`);
            } catch (error) {
                newErrors.code = `Invalid JavaScript syntax: ${error.message}`;
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    }, [formData]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setIsSubmitting(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 500));

            const cleanedData = {
                ...formData,
                name: formData.name.trim(),
                description: formData.description.trim(),
                code: formData.code.trim()
            };

            onSave(cleanedData);
        } catch {
            setErrors({ submit: 'Failed to save function. Please try again.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
    };

    const isValid = formData.name.trim() && formData.table;
    const selectedTable = tables.find(t => t.name === formData.table);

    const functionTypes = [
        { value: 'Calculation', label: 'Calculation', color: 'info' },
        { value: 'Validation', label: 'Validation', color: 'warning' },
        { value: 'Transformation', label: 'Transformation', color: 'primary' },
        { value: 'Trigger', label: 'Trigger', color: 'success' }
    ];

    const getCodeTemplate = (type, name) => {
        const fn = name || 'myFunction';
        switch (type) {
            case 'Calculation':
                return `function ${fn}(data) {
    const total = data.quantity * data.price;
    return total;
}`;
            case 'Validation':
                return `function ${fn}(data) {
    return data.email?.includes('@');
}`;
            case 'Transformation':
                return `function ${fn}(data) {
    return { ...data, fullName: data.firstName + ' ' + data.lastName };
}`;
            case 'Trigger':
                return `function ${fn}(data, action, context) {
    if (action === 'insert') console.log('Inserted:', data);
}`;
            default:
                return `function ${fn}(data) { return data; }`;
        }
    };

    const insertTemplate = () => {
        setFormData(prev => ({
            ...prev,
            code: getCodeTemplate(formData.type, formData.name)
        }));
    };

    const handleClose = () => {
        if (formData.name || formData.description || formData.code) {
            if (window.confirm('You have unsaved changes. Close anyway?')) {
                onHide();
            }
        } else {
            onHide();
        }
    };

    return (
        <Modal show={show} onHide={handleClose} size="xl" backdrop="static" keyboard={false}>
            <Modal.Header closeButton>
                <Modal.Title>
                    {func ? 'Edit Function' : 'Add New Function'}{' '}
                    {formData.type && (
                        <Badge bg={functionTypes.find(t => t.value === formData.type)?.color || 'secondary'}>
                            {formData.type}
                        </Badge>
                    )}
                </Modal.Title>
            </Modal.Header>

            <Form onSubmit={handleSubmit}>
                <Modal.Body style={{ maxHeight: '70vh', overflowY: 'auto' }}>
                    {Object.keys(errors).length > 0 && (
                        <Alert variant="danger">
                            <Alert.Heading>Fix the following errors:</Alert.Heading>
                            <ul className="mb-0">
                                {Object.entries(errors).map(([key, msg]) => (
                                    <li key={key}><strong>{key}:</strong> {msg}</li>
                                ))}
                            </ul>
                        </Alert>
                    )}

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Function Name *</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="e.g. calculateTotal"
                                    value={formData.name}
                                    onChange={(e) => handleInputChange('name', e.target.value)}
                                    isInvalid={!!errors.name}
                                    disabled={isSubmitting}
                                />
                                <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Associated Table *</Form.Label>
                                <Form.Select
                                    value={formData.table}
                                    onChange={(e) => handleInputChange('table', e.target.value)}
                                    isInvalid={!!errors.table}
                                    disabled={isSubmitting}
                                >
                                    <option value="">Select a table</option>
                                    {tables.map(table => (
                                        <option key={table.id || table.name} value={table.name}>
                                            {table.name} ({table.columns?.length || 0} columns)
                                        </option>
                                    ))}
                                </Form.Select>
                                <Form.Control.Feedback type="invalid">{errors.table}</Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>

                    {selectedTable && (
                        <div className="p-2 bg-light rounded mb-3">
                            <strong>Table Columns:</strong>{' '}
                            {selectedTable.columns?.map((col, i) => (
                                <Badge key={i} bg="light" text="dark" className="me-1">{col}</Badge>
                            ))}
                        </div>
                    )}

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Function Type</Form.Label>
                                <Form.Select
                                    value={formData.type}
                                    onChange={(e) => handleInputChange('type', e.target.value)}
                                    disabled={isSubmitting}
                                >
                                    {functionTypes.map(t => (
                                        <option key={t.value} value={t.value}>{t.label}</option>
                                    ))}
                                </Form.Select>
                            </Form.Group>
                        </Col>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Description *</Form.Label>
                                <Form.Control
                                    type="text"
                                    value={formData.description}
                                    placeholder="Briefly describe the function"
                                    onChange={(e) => handleInputChange('description', e.target.value)}
                                    isInvalid={!!errors.description}
                                    disabled={isSubmitting}
                                />
                                <Form.Control.Feedback type="invalid">{errors.description}</Form.Control.Feedback>
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <div className="d-flex justify-content-between mb-2">
                            <Form.Label>Function Code</Form.Label>
                            <div>
                                <Button
                                    variant="outline-info"
                                    size="sm"
                                    onClick={insertTemplate}
                                    disabled={isSubmitting}
                                >
                                    📝 Insert Template
                                </Button>{' '}
                                <Button
                                    variant="outline-secondary"
                                    size="sm"
                                    onClick={() => handleInputChange('code', '')}
                                    disabled={isSubmitting}
                                >
                                    🗑️ Clear
                                </Button>
                            </div>
                        </div>
                        <Form.Control
                            as="textarea"
                            rows={codeLines}
                            value={formData.code}
                            onChange={(e) => handleInputChange('code', e.target.value)}
                            placeholder="Enter JavaScript code here..."
                            style={{
                                fontFamily: 'Consolas, Monaco, "Courier New", monospace',
                                fontSize: '14px',
                                lineHeight: 1.5,
                                resize: 'vertical'
                            }}
                            isInvalid={!!errors.code}
                            disabled={isSubmitting}
                        />
                        <Form.Control.Feedback type="invalid">{errors.code}</Form.Control.Feedback>
                        {formData.code && (
                            <Form.Text className="text-muted">
                                Lines: {formData.code.split('\n').length} | Characters: {formData.code.length}
                            </Form.Text>
                        )}
                    </Form.Group>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose} disabled={isSubmitting}>
                        Cancel
                    </Button>
                    <Button variant="success" type="submit" disabled={!isValid || isSubmitting}>
                        {isSubmitting ? (
                            <>
                                <Spinner as="span" animation="border" size="sm" className="me-2" />{' '}
                                {func ? 'Updating...' : 'Creating...'}
                            </>
                        ) : func ? 'Update Function' : 'Create Function'}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default FunctionModal;
