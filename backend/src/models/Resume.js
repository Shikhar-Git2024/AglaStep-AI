const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fileName: { type: String, required: true },
    fileUrl: { type: String, required: true },
    fileSize: { type: Number },
    mimeType: { type: String },
    status: { type: String, enum: ['uploaded', 'processing', 'parsed', 'error'], default: 'uploaded' },
    extractedData: { type: Object, default: {} },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Resume', resumeSchema);
