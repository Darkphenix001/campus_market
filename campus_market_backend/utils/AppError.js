/**
 * Custom operational error class.
 * Pass statusCode to set the HTTP status; details is an optional array of
 * field-level validation messages.
 */
class AppError extends Error {
    constructor(message, statusCode = 500, details = []) {
        super(message);
        this.statusCode = statusCode;
        this.status = statusCode >= 400 && statusCode < 500 ? 'fail' : 'error';
        this.isOperational = true;   // mark as a known, expected error
        this.details = details;      // optional array of validation strings
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;
