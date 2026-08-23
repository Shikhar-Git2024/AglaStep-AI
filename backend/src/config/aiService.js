const env = require('./environment');

const aiServiceConfig = {
  baseUrl: env.aiServiceUrl,
  timeout: 10000, // 10s default timeout
  endpoints: {
    health: '/api/v1/health',
    analyzeResume: '/api/v1/resume/analyze',
    generateQuestions: '/api/v1/questions/generate',
    evaluateAnswer: '/api/v1/evaluation/answer',
    analyzePersonalization: '/api/v1/personalization/analyze',
    generateRecommendation: '/api/v1/recommendations/generate',
  },
};

module.exports = aiServiceConfig;
