const AppError = require('../utils/AppError');

/**
 * 404 handler – place AFTER all valid routes.
 */
const notFound = (req, res, next) => {
    next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
};

/**
 * Global error handler – must have exactly 4 parameters so Express
 * recognises it as an error-handling middleware.
 */
const errorHandler = (err, req, res, next) => {   // eslint-disable-line no-unused-vars
    // Default to 500 if statusCode wasn't set on the error object
    const statusCode = err.statusCode || 500;
    const status     = err.status     || 'error';

    if (process.env.NODE_ENV !== 'production') {
        console.error('[ERROR]', err.stack || err.message);
    }

    res.status(statusCode).json({
        success: false,
        status,
        message: err.message || 'Internal Server Error',
        ...(err.details && err.details.length ? { details: err.details } : {}),
        ...(process.env.NODE_ENV !== 'production' ? { stack: err.stack } : {})
    });
};

module.exports = { notFound, errorHandler };
