const Recommendation = require('../../models/Recommendation');
const PreparationPlan = require('../../models/PreparationPlan');

const getPreparationPlan = async (userId) => {
  let plan = await PreparationPlan.findOne({ userId }).populate('targetCompany').populate('targetRole');
  if (!plan) {
    plan = { userId, milestones: [], status: 'active', message: 'No active plan generated yet.' };
  }
  return plan;
};

const getRecommendations = async (userId) => {
  return await Recommendation.find({ userId });
};

module.exports = {
  getPreparationPlan,
  getRecommendations,
};
