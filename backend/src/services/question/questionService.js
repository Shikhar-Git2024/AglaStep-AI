const aiClientService = require('../ai/aiClientService');

const generateQuestions = async (userId, targetRole, targetCompany, domain) => {
  return await aiClientService.generateQuestions({ userId, targetRole, targetCompany, domain });
};

module.exports = {
  generateQuestions,
};
