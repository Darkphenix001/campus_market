// Import the express framework to handle HTTP routing and middleware
const express = require('express');
// Import cors middleware to allow cross-origin requests
const cors = require('cors');
// Import path module to handle file and directory paths
const path = require('path');
// Import authentication route module
const authRoutes = require('./routes/authRoutes');
// Import item management route module
const itemRoutes = require('./routes/itemRoutes');

// Initialize the Express application instance
const app = express();

// Enable CORS middleware for all incoming requests
app.use(cors());

// Enable built-in JSON body parser middleware to parse incoming JSON payloads
app.use(express.json());

// Serve static files (uploaded item images) publicly from the 'uploads' folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health Check Route
app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'CampusMarket backend connected to MariaDB is running.'
    });
});

// Mount authentication routes under the /api/auth path prefix
app.use('/api/auth', authRoutes);

// Mount item management routes under the /api/items path prefix
app.use('/api/items', itemRoutes);

// Centralized Error Handling Middleware for catching runtime errors
app.use((err, req, res, next) => {
    // Log the error message to the server console for debugging
    console.error(err.message);

    // Return a consistent JSON error response with status code 500
    res.status(500).json({
        success: false,
        message: 'Internal Server Error',
        error: err.message
    });
});

// Export the configured app instance (required by Supertest for automated testing)
module.exports = app;
