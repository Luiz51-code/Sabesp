const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',          
    password: 'root',        
    database: 'saeb_db',
    port: 3306,            
    waitForConnections: true,
    connectionLimit: 10
});

pool.getConnection()
    .then(conn => {
        console.log('Conectado com sucesso ao MariaDB!');
        conn.release();
    })
    .catch(err => {
        console.error('Erro ao conectar no MariaDB:', err.message);
    });

module.exports = pool;