// Get all tables overview
app.get('/api/tables/all', async (req, res) => {
    try {
        const [tables] = await connection.execute('SHOW TABLES');
        const result = {};
        
        for (const table of tables) {
            const tableName = Object.values(table)[0];
            const [rows] = await connection.execute(`SELECT * FROM ${tableName} LIMIT 10`);
            result[tableName] = rows;
        }
        
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get table info
app.get('/api/tables/:tableName/info', async (req, res) => {
    try {
        const { tableName } = req.params;
        const [columns] = await connection.execute(`DESCRIBE ${tableName}`);
        const [rowCount] = await connection.execute(`SELECT COUNT(*) as count FROM ${tableName}`);
        
        res.json({
            columns,
            rowCount: rowCount[0].count,
            description: `Structure of ${tableName} table`
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Execute custom query
app.post('/api/query', async (req, res) => {
    try {
        const { query } = req.body;
        
        // Basic security check - you might want to enhance this
        if (query.trim().toLowerCase().startsWith('drop') || 
            query.trim().toLowerCase().startsWith('alter')) {
            return res.status(400).json({ error: 'DROP and ALTER commands are not allowed' });
        }
        
        const [result] = await connection.execute(query);
        res.json({ 
            message: 'Query executed successfully',
            result,
            affectedRows: result.affectedRows || result.length
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});