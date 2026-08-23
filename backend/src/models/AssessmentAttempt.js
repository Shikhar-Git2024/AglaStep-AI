const mongoose = require('mongoose');

const assessmentAttemptSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    assessmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Assessment', required: true },
    score: { type: Number, default: 0 },
    answers: [{ questionId: String, answer: String, isCorrect: Boolean, score: Number }],
    status: { type: String, enum: ['in_progress', 'completed'], default: 'in_progress' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AssessmentAttempt', assessmentAttemptSchema);
