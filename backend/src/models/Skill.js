const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    category: { type: String, required: true }, // e.g. Backend, Frontend, Database, OS
    domain: { type: String, default: 'Software Engineering' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
