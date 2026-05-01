/**
 * Error Handler Middleware
 * Catches and handles errors globally
 */

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.message);

  // Default error status and message
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((error) => error.message)
      .join(', ');
  }

  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid ID format';
  }

  // Send error response
  res.status(statusCode).json({
    success: false,
    error: message,
    statusCode: statusCode
  });
};

module.exports = errorHandler;
