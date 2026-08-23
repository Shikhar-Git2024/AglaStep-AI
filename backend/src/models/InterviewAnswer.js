const mongoose = require('mongoose');

const interviewAnswerSchema = new mongoose.Schema(
  {
    sessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'InterviewSession', required: true },
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    candidateAnswer: { type: String, required: true },
    score: { type: Number, default: 0 },
    feedback: { type: String, default: '' },
    evaluatedByAI: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('InterviewAnswer', interviewAnswerSchema);
