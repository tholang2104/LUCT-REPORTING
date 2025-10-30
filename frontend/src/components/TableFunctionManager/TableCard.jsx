import React from 'react';
import { Card, Badge, Button } from 'react-bootstrap';

const TableCard = ({ table, onEdit, onDelete }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'Empty': return 'warning';
            case 'Populated': return 'success';
            case 'Archived': return 'secondary';
            default: return 'primary';
        }
    };

    const handleDelete = () => {
        if (window.confirm(`Are you sure you want to delete the table "${table.name}"?`)) {
            onDelete(table.id);
        }
    };

    return (
        <Card className="h-100 shadow-sm">
            <Card.Header className="d-flex justify-content-between align-items-center">
                <strong className="text-truncate" title={table.name}>
                    {table.name}
                </strong>
                <Badge bg={getStatusColor(table.status)}>
                    {table.status}
                </Badge>
            </Card.Header>
            <Card.Body>
                <div className="mb-2">
                    <small className="text-muted">Description:</small>
                    <p className="mb-2 text-truncate" title={table.description || 'No description'}>
                        {table.description || 'No description provided'}
                    </p>
                </div>
                <div className="mb-2">
                    <small className="text-muted">Columns ({table.columns?.length || 0}):</small>
                </div>
                <div className="mb-3" style={{ maxHeight: '120px', overflowY: 'auto' }}>
                    {table.columns && table.columns.length > 0 ? (
                        table.columns.map((column, index) => (
                            <Badge key={index} bg="light" text="dark" className="me-1 mb-1">
                                {column}
                            </Badge>
                        ))
                    ) : (
                        <small className="text-muted">No columns defined</small>
                    )}
                </div>
                <small className="text-muted">Created: {table.created || 'Unknown'}</small>
            </Card.Body>
            <Card.Footer>
                <div className="d-flex gap-2 flex-wrap">
                    <Button 
                        variant="outline-primary" 
                        size="sm"
                        onClick={() => onEdit(table)}
                    >
                        Edit
                    </Button>
                    <Button 
                        variant="outline-info" 
                        size="sm"
                        title="View Data"
                    >
                        View
                    </Button>
                    <Button 
                        variant="outline-success" 
                        size="sm"
                        title="Add Data"
                    >
                        Add Data
                    </Button>
                    <Button 
                        variant="outline-danger" 
                        size="sm"
                        onClick={handleDelete}
                    >
                        Delete
                    </Button>
                </div>
            </Card.Footer>
        </Card>
    );
};

export default TableCard;
