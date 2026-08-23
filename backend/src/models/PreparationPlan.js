const mongoose = require('mongoose');

const preparationPlanSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    targetCompany: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
    targetRole: { type: mongoose.Schema.Types.ObjectId, ref: 'Role' },
    milestones: [
      {
        title: String,
        domain: String,
        isCompleted: Boolean,
        dueDate: Date,
      },
    ],
    status: { type: String, enum: ['active', 'paused', 'completed'], default: 'active' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PreparationPlan', preparationPlanSchema);
