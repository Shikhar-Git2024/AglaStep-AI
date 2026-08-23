const CandidateProfile = require('../../models/CandidateProfile');

const getCandidateProfile = async (userId) => {
  let profile = await CandidateProfile.findOne({ userId })
    .populate('targetCompany')
    .populate('targetRole')
    .populate('skills');
  if (!profile) {
    profile = await CandidateProfile.create({ userId });
  }
  return profile;
};

const updateCandidateProfile = async (userId, updateData) => {
  return await CandidateProfile.findOneAndUpdate({ userId }, updateData, { new: true, upsert: true });
};

const setTargetCompanyAndRole = async (userId, targetCompanyId, targetRoleId) => {
  return await CandidateProfile.findOneAndUpdate(
    { userId },
    { targetCompany: targetCompanyId, targetRole: targetRoleId },
    { new: true, upsert: true }
  );
};

module.exports = {
  getCandidateProfile,
  updateCandidateProfile,
  setTargetCompanyAndRole,
};
