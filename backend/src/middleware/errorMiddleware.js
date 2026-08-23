const { sendError } = require('../utils/responseHandler');

const errorHandler = (err, req, res, next) => {
  console.error('[Error Middleware]', err.stack || err.message);
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  return sendError(res, err.message || 'Server Error', statusCode, err);
};

module.exports = errorHandler;
