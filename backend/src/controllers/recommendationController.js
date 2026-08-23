const recommendationService = require('../services/recommendation/recommendationService');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const getPreparation = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : req.query.userId;
    const plan = await recommendationService.getPreparationPlan(userId);
    return sendSuccess(res, plan);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

const getRecommendations = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : req.query.userId;
    const recommendations = await recommendationService.getRecommendations(userId);
    return sendSuccess(res, recommendations);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

module.exports = {
  getPreparation,
  getRecommendations,
};
