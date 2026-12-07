const db = require('../config/db'); // Import the database connection pool module

class UserModel { // Define a class to encapsulate user database operations
    static async getByEmail(email) { // Static method to retrieve a user record by email address
        const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]); // Execute parameterized SQL query to prevent SQL injection
        return rows[0]; // Return the first matched user object or undefined if not found
    }

    static async create(name, email, hashedPassword, role) { // Static method to insert a new user record into the database
        const [result] = await db.execute( // Execute SQL insert query
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', // SQL query with placeholders
            [name, email, hashedPassword, role || 'buyer'] // Parameter values array, defaulting role to 'buyer'
        );
        return { id: result.insertId, name, email, role: role || 'buyer' }; // Return newly created user object with database ID
    }
}

module.exports = UserModel; // Export the UserModel class for use in routes
