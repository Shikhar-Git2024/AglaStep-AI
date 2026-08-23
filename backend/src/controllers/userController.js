const User = require('../models/User');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    return sendSuccess(res, user);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

module.exports = {
  getProfile,
};
