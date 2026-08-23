const mongoose = require('mongoose');

const performanceRecordSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    domain: { type: String, required: true },
    proficiencyScore: { type: Number, required: true, min: 0, max: 100 },
    assessmentsCompleted: { type: Number, default: 0 },
    interviewsCompleted: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PerformanceRecord', performanceRecordSchema);
