const assessmentService = require('../services/assessment/assessmentService');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const createAssessment = async (req, res) => {
  try {
    const assessment = await assessmentService.createAssessment(req.body);
    return sendSuccess(res, assessment, 'Assessment created', 201);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

const submitAssessment = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : req.body.userId;
    const attempt = await assessmentService.submitAssessment(userId, req.params.id, req.body.answers);
    return sendSuccess(res, attempt, 'Assessment submitted');
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

module.exports = {
  createAssessment,
  submitAssessment,
};
