const mongoose = require('mongoose');

const interviewSessionSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetCompany: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
    targetRole: { type: mongoose.Schema.Types.ObjectId, ref: 'Role' },
    status: { type: String, enum: ['scheduled', 'active', 'completed'], default: 'scheduled' },
    overallScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('InterviewSession', interviewSessionSchema);
