/**
 * Higher-order function to wrap async express route handlers.
 * Automatically catches any rejected promise and forwards it to next(err).
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
