const axios = require('axios');
const aiConfig = require('../../config/aiService');

const aiClient = axios.create({
  baseURL: aiConfig.baseUrl,
  timeout: aiConfig.timeout,
  headers: { 'Content-Type': 'application/json' },
});

const analyzeResume = async (resumeData) => {
  try {
    const response = await aiClient.post(aiConfig.endpoints.analyzeResume, resumeData);
    return response.data;
  } catch (error) {
    console.error(`[AI Client Error - analyzeResume] ${error.message}`);
    return { status: 'pending_implementation', error: error.message };
  }
};

const generateQuestions = async (params) => {
  try {
    const response = await aiClient.post(aiConfig.endpoints.generateQuestions, params);
    return response.data;
  } catch (error) {
    console.error(`[AI Client Error - generateQuestions] ${error.message}`);
    return { status: 'pending_implementation', error: error.message };
  }
};

const evaluateAnswer = async (answerData) => {
  try {
    const response = await aiClient.post(aiConfig.endpoints.evaluateAnswer, answerData);
    return response.data;
  } catch (error) {
    console.error(`[AI Client Error - evaluateAnswer] ${error.message}`);
    return { status: 'pending_implementation', error: error.message };
  }
};

const generateRecommendation = async (profileData) => {
  try {
    const response = await aiClient.post(aiConfig.endpoints.generateRecommendation, profileData);
    return response.data;
  } catch (error) {
    console.error(`[AI Client Error - generateRecommendation] ${error.message}`);
    return { status: 'pending_implementation', error: error.message };
  }
};

module.exports = {
  analyzeResume,
  generateQuestions,
  evaluateAnswer,
  generateRecommendation,
};
