const interviewService = require('../services/interview/interviewService');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const createInterviewSession = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : req.body.userId;
    const { targetCompany, targetRole } = req.body;
    const session = await interviewService.createInterviewSession(userId, targetCompany, targetRole);
    return sendSuccess(res, session, 'Interview session created', 201);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

const submitAnswer = async (req, res) => {
  try {
    const sessionId = req.params.id;
    const { questionId, answer } = req.body;
    const result = await interviewService.submitAnswer(sessionId, questionId, answer);
    return sendSuccess(res, result, 'Answer submitted for evaluation');
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

module.exports = {
  createInterviewSession,
  submitAnswer,
};
