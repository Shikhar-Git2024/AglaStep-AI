const Assessment = require('../../models/Assessment');
const AssessmentAttempt = require('../../models/AssessmentAttempt');

const createAssessment = async (assessmentData) => {
  return await Assessment.create(assessmentData);
};

const submitAssessment = async (userId, assessmentId, answers) => {
  return await AssessmentAttempt.create({
    userId,
    assessmentId,
    answers,
    status: 'completed',
  });
};

module.exports = {
  createAssessment,
  submitAssessment,
};
