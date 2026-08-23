const candidateService = require('../services/candidate/candidateService');
const { sendSuccess, sendError } = require('../utils/responseHandler');

const getCandidateProfile = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : req.query.userId;
    const profile = await candidateService.getCandidateProfile(userId);
    return sendSuccess(res, profile);
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

const updateCandidateProfile = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : req.body.userId;
    const profile = await candidateService.updateCandidateProfile(userId, req.body);
    return sendSuccess(res, profile, 'Candidate profile updated');
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

const setTarget = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : req.body.userId;
    const { targetCompany, targetRole } = req.body;
    const profile = await candidateService.setTargetCompanyAndRole(userId, targetCompany, targetRole);
    return sendSuccess(res, profile, 'Target company and role updated');
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

const getTarget = async (req, res) => {
  try {
    const userId = req.user ? req.user.id : req.query.userId;
    const profile = await candidateService.getCandidateProfile(userId);
    return sendSuccess(res, {
      targetCompany: profile ? profile.targetCompany : null,
      targetRole: profile ? profile.targetRole : null,
    });
  } catch (error) {
    return sendError(res, error.message, 500);
  }
};

module.exports = {
  getCandidateProfile,
  updateCandidateProfile,
  setTarget,
  getTarget,
};
