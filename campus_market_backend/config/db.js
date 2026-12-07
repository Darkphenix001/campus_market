// Import the mysql2 library to allow Node.js to communicate with MySQL/MariaDB
const mysql = require('mysql2');
// Import the dotenv library to load environment variables from a .env file into process.env
const dotenv = require('dotenv');
// Execute dotenv configuration to read and parse the .env file
dotenv.config();

/**
 * Create a database connection pool.
 * A pool manages multiple reusable database connections for efficiency.
 */
const pool = mysql.createPool({
    // Specifies the database server address (loaded from .env, e.g., 'localhost')
    host: process.env.DB_HOST,
    // Specifies the database username (loaded from .env, e.g., 'root')
    user: process.env.DB_USER,
    // Specifies the database user password (loaded from .env, usually empty for XAMPP)
    password: process.env.DB_PASSWORD,
    // Specifies the target database name (loaded from .env, e.g., 'campus_market_db')
    database: process.env.DB_NAME,
    // Specifies the database communication port (loaded from .env, typically 3306)
    port: process.env.DB_PORT,
    // Tells the pool to queue incoming requests if all connections are currently busy
    waitForConnections: true,
    // Sets the maximum number of concurrent database connections allowed in the pool
    connectionLimit: 10,
    // Sets the maximum number of requests allowed to wait in the queue (0 means unlimited)
    queueLimit: 0,
    decimalNumbers: true
});

// Test the database connection pool right when the application starts up
pool.getConnection((err, connection) => {
    // Check if an error occurred while trying to get a connection from the pool
    if (err) {
        // Print an error message to the console if the connection failed
        console.error('Database connection failed:', err.message);
    } else {
        // Print a success message if the connection was established successfully
        console.log('Successfully connected to MariaDB via XAMPP!');
        // Release the test connection back to the pool so other queries can use it
        connection.release();
    }
});

// Export the connection pool with promise support enabled (allows using async/await in models)
module.exports = pool.promise();
