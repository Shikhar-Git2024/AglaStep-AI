const env = require('../config/environment');

const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || 'Internal Server Error';

  // Handle Mongoose Bad ObjectId (CastError)
  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid resource ID: ${err.value}`;
  }

  // Handle Mongoose Duplicate Key Error
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    message = `Duplicate field value entered for '${field}'. Please use another value.`;
  }

  // Handle Mongoose Validation Error
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((val) => val.message).join(', ');
  }

  // Handle invalid JSON body in incoming request
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Invalid JSON payload received';
  }

  // Suppress log pollution during test runner execution (e.g., JEST_WORKER_ID or NODE_ENV=test)
  // while preserving essential error logging in development and production environments
  const isTestingEnvironment = process.env.NODE_ENV === 'test' || Boolean(process.env.JEST_WORKER_ID) || env.isTest();

  if (!isTestingEnvironment) {
    console.error(`[Error Middleware] ${req.method} ${req.originalUrl} - ${statusCode}: ${message}`);
    if (env.isDevelopment() && err.stack) {
      console.error(err.stack);
    }
  }

  return res.status(statusCode).json({
    status: 'error',
    message,
    ...(env.isDevelopment() && { stack: err.stack }),
  });
};

module.exports = errorHandler;
