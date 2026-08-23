const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    level: { type: String, enum: ['junior', 'mid', 'senior', 'lead'], default: 'mid' },
    requiredSkills: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }],
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Role', roleSchema);
