const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'luct_reporting_system'
});

console.log('🔍 Checking Database Connection...');

connection.connect((err) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
        return;
    }
    
    console.log('✅ Connected to MySQL database');
    
    // Check tables
    connection.query('SHOW TABLES', (err, results) => {
        if (err) {
            console.error('❌ Error showing tables:', err.message);
            return;
        }
        
        console.log('📋 Database Tables:');
        results.forEach(row => {
            console.log('   -', Object.values(row)[0]);
        });
        
        // Check reports count
        connection.query('SELECT COUNT(*) as count FROM reports', (err, results) => {
            if (err) {
                console.error('❌ Error counting reports:', err.message);
                return;
            }
            
            console.log(`📊 Total Reports in database: ${results[0].count}`);
            
            // Show latest reports
            connection.query(`
                SELECT 
                    id, faculty_name, class_id, course_id, 
                    date_of_lecture, week_of_reporting,
                    created_at 
                FROM reports 
                ORDER BY created_at DESC 
                LIMIT 3
            `, (err, results) => {
                if (err) {
                    console.error('❌ Error fetching reports:', err.message);
                    return;
                }
                
                console.log('📝 Latest Reports:');
                if (results.length === 0) {
                    console.log('   No reports found in database');
                } else {
                    results.forEach(report => {
                        console.log(`   - ID: ${report.id}, Date: ${report.date_of_lecture}, Week: ${report.week_of_reporting}`);
                    });
                }
                
                connection.end();
            });
        });
    });
});