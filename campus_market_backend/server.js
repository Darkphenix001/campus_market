// Import dotenv to load environment variables from the .env file
const dotenv = require('dotenv');
// Load environment variables into process.env
dotenv.config();

// Import the configured Express application from app.js
const appInstance = require('./app');

// Retrieve the server port from environment variables or default to 5000
const PORT = process.env.PORT || 5000;

// Start the server and listen for incoming HTTP requests on the specified port
const server = appInstance.listen(PORT, () => {
    console.log(`CampusMarket server is running live on port ${PORT}`);
});

// Graceful shutdown: finish current requests before exiting (Ctrl+C or stop signal)
const shutdown = () => server.close(() => process.exit(0));
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
