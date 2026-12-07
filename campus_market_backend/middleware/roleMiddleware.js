const authorizeRoles = (...allowedRoles) => { // Define higher-order function accepting allowed role arguments
    return (req, res, next) => { // Return standard Express middleware function
        if (!req.user || !allowedRoles.includes(req.user.role)) { // Check if user payload exists and if their role is permitted
            return res.status(403).json({ // If unauthorized role
                success: false, // Success flag
                message: 'Forbidden: You do not have the required role permissions for this action.' // Error message
            });
        }
        next(); // If role matches allowed list, proceed to next handler
    };
};

module.exports = authorizeRoles; // Export role authorization middleware
