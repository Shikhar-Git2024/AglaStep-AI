const questionService = require('../services/question/questionService');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const generateQuestions = async (req, res) => {
  try {
    const { targetRole, targetCompany, domain } = req.body;
    const userId = req.user ? req.user.id : req.body.userId;
    const result = await questionService.generateQuestions(userId, targetRole, targetCompany, domain);
    return sendSuccess(res, result, 'Questions generated');
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

module.exports = {
  generateQuestions,
};
