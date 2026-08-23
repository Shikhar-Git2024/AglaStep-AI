const InterviewSession = require('../../models/InterviewSession');
const InterviewAnswer = require('../../models/InterviewAnswer');
const aiClientService = require('../ai/aiClientService');

const createInterviewSession = async (userId, targetCompany, targetRole) => {
  return await InterviewSession.create({
    userId,
    targetCompany,
    targetRole,
    status: 'active',
  });
};

const submitAnswer = async (sessionId, questionId, candidateAnswer) => {
  const answer = await InterviewAnswer.create({
    sessionId,
    questionId,
    candidateAnswer,
  });
  
  // Async call to Python AI evaluation endpoint
  aiClientService.evaluateAnswer({ answerId: answer._id, candidateAnswer }).catch(err => {
    console.error('Background AI evaluation call failed:', err.message);
  });

  return answer;
};

module.exports = {
  createInterviewSession,
  submitAnswer,
};
