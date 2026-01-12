// src/presentation/middlewares/errorHandler.js
function errorHandler(err, req, res, next) {
    console.error('Error:', err.message);

    // กำหนด status code ตามประเภท error
    let statusCode = 500; // Default: Internal Server Error

    if (err.name === 'ValidationError') {
        statusCode = 400; // Bad Request
    } else if (err.name === 'NotFoundError') {
        statusCode = 404; // Not Found
    } else if (err.name === 'ConflictError') {
        statusCode = 409; // Conflict
    }

    res.status(statusCode).json({
        error: err.message || 'Internal server error'
    });
}

module.exports = errorHandler;
