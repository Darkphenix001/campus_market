const express = require('express'); // Import the Express framework
const router = express.Router(); // Create a new Express router instance
const bcrypt = require('bcryptjs'); // Import bcryptjs for secure password hashing and comparison
const jwt = require('jsonwebtoken'); // Import jsonwebtoken for generating authentication tokens
const UserModel = require('../models/userModel'); // Import the UserModel for database queries

// REGISTER ROUTE
router.post('/register', async (req, res, next) => { // Define POST endpoint for user registration
    try { // Begin try block to catch potential runtime errors
        const { name, email, password, role } = req.body; // Destructure fields from the incoming request body
        if (!name || !email || !password) { // Check if any mandatory fields are missing
            return res.status(400).json({ success: false, message: 'Please provide name, email, and password.' }); // Return 400 Bad Request error
        }
        const existingUser = await UserModel.getByEmail(email); // Check if a user with this email already exists in the database
        if (existingUser) { // If user already exists
            return res.status(400).json({ success: false, message: 'Email is already registered.' }); // Return conflict error
        }
        const salt = await bcrypt.genSalt(10); // Generate a cryptographic salt with 10 rounds
        const hashedPassword = await bcrypt.hash(password, salt); // Hash the plain-text password using the generated salt
        const newUser = await UserModel.create(name, email, hashedPassword, role); // Save the new user into the database
        res.status(201).json({ success: true, message: 'User registered successfully', data: newUser }); // Return 201 Created success response
    } catch (error) { // Catch block for error handling
        next(error); // Forward error to centralized error handling middleware
    }
});

// LOGIN ROUTE
router.post('/login', async (req, res, next) => { // Define POST endpoint for user authentication
    try { // Begin try block
        const { email, password } = req.body; // Extract email and password from request body
        if (!email || !password) { // Validate presence of credentials
            return res.status(400).json({ success: false, message: 'Please provide email and password.' }); // Return validation error
        }
        const user = await UserModel.getByEmail(email); // Look up user in database by email
        if (!user) { // If user record does not exist
            return res.status(401).json({ success: false, message: 'Invalid email or password.' }); // Return 401 Unauthorized
        }
        const isMatch = await bcrypt.compare(password, user.password); // Compare incoming password with stored hashed password
        if (!isMatch) { // If passwords do not match
            return res.status(401).json({ success: false, message: 'Invalid email or password.' }); // Return 401 Unauthorized
        }
        const token = jwt.sign( // Generate a JSON Web Token
            { id: user.id, email: user.email, role: user.role }, // Payload containing user ID, email, and role
            process.env.JWT_SECRET, // Secret key from environment variables
            { expiresIn: '1d' } // Token expiration time set to 1 day
        );
        res.status(200).json({ // Return successful login response
            success: true, // Success flag
            message: 'Login successful', // Success message
            token, // Generated JWT token string
            user: { id: user.id, name: user.name, email: user.email, role: user.role } // User summary info
        });
    } catch (error) { // Catch block
        next(error); // Forward error
    }
});

module.exports = router; // Export authentication router
