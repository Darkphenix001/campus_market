const jwt = require('jsonwebtoken'); // Import jsonwebtoken library to verify tokens

const verifyToken = (req, res, next) => { // Define middleware function to authenticate requests
    const authHeader = req.headers['authorization']; // Retrieve the Authorization header from the incoming request
    if (!authHeader || !authHeader.startsWith('Bearer ')) { // Check if header is missing or does not start with 'Bearer '
        return res.status(401).json({ success: false, message: 'Access denied. No token provided.' }); // Reject request with 401 Unauthorized
    }
    const token = authHeader.split(' ')[1]; // Extract the token string from 'Bearer <token>'
    try { // Begin try block to verify JWT signature and expiration
        const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify token using secret key
        req.user = decoded; // Attach decoded user payload (id, email, role) to request object
        next(); // Pass control to the next middleware or route handler
    } catch (error) { // Catch block if verification fails (e.g., token expired or tampered)
        return res.status(401).json({ success: false, message: 'Invalid or expired token.' }); // Reject request with 401 Unauthorized
    }
};

module.exports = verifyToken; // Export authentication middleware function
