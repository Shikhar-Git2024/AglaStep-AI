const jwt = require('jsonwebtoken');
const env = require('../config/environment');
const { sendError } = require('../utils/responseHandler');

const protect = (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    return sendError(res, 'Not authorized, no token provided', 401);
  }
  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    req.user = decoded;
    next();
  } catch (error) {
    return sendError(res, 'Not authorized, token validation failed', 401, error);
  }
};

module.exports = { protect };
