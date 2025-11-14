// server/src/middleware/errorHandler.js
const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  // Log error details for debugging
  logger.error('Error occurred:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    body: req.body,
    params: req.params,
    query: req.query,
    user: req.user ? req.user.id : 'Unauthenticated'
  });

  // Don't leak error details in production
  if (process.env.NODE_ENV === 'production') {
    return res.status(500).json({
      error: 'Internal Server Error',
      requestId: req.requestId
    });
  }

  // Detailed error in development
  res.status(err.status || 500).json({
    error: err.message,
    stack: err.stack,
    ...(err.details && { details: err.details })
  });
};

module.exports = errorHandler;