const sendSuccess = (res, data, message = 'Success', statusCode = 200) => {
  return res.status(statusCode).json({
    status: 'success',
    message,
    data,
  });
};

const sendError = (res, message = 'Internal Server Error', statusCode = 500, error = null) => {
  return res.status(statusCode).json({
    status: 'error',
    message,
    error: error ? error.message || error : undefined,
  });
};

module.exports = {
  sendSuccess,
  sendError,
};
