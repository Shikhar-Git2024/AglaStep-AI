const mongoose = require('mongoose');

const candidateProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    experienceLevel: { type: String, enum: ['fresher', 'mid', 'senior', 'lead'], default: 'fresher' },
    summary: { type: String, default: '' },
    skills: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
    targetCompany: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
    targetRole: { type: mongoose.Schema.Types.ObjectId, ref: 'Role' },
    weaknessAreas: [{ type: String }],
    overallReadinessScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CandidateProfile', candidateProfileSchema);
