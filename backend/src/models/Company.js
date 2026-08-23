const mongoose = require('mongoose');

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    industry: { type: String },
    tier: { type: String, enum: ['MAANG', 'Unicorn', 'Enterprise', 'Startup'], default: 'Enterprise' },
    focusCompetencies: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Company', companySchema);
