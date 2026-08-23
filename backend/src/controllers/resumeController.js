const resumeService = require('../services/resume/resumeService');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return sendError(res, 'Please upload a resume file', 400);
    }
    const userId = req.user ? req.user.id : req.body.userId;
    const resume = await resumeService.uploadResume(userId, req.file);
    return sendSuccess(res, resume, 'Resume uploaded successfully', 201);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

const getResumeById = async (req, res) => {
  try {
    const resume = await resumeService.getResumeById(req.params.id);
    if (!resume) {
      return sendError(res, 'Resume not found', 404);
    }
    return sendSuccess(res, resume);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

module.exports = {
  uploadResume,
  getResumeById,
};
