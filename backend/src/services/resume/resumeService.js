const Resume = require('../../models/Resume');
const aiClientService = require('../ai/aiClientService');

const uploadResume = async (userId, fileData) => {
  const resume = await Resume.create({
    userId,
    fileName: fileData.originalname || fileData.filename,
    fileUrl: fileData.path || '/uploads/' + fileData.filename,
    fileSize: fileData.size,
    mimeType: fileData.mimetype,
    status: 'uploaded',
  });

  // Async call to Python AI Service
  aiClientService.analyzeResume({ resumeId: resume._id, fileUrl: resume.fileUrl }).catch(err => {
    console.error('Background AI resume processing failed:', err.message);
  });

  return resume;
};

const getResumeById = async (resumeId) => {
  return await Resume.findById(resumeId);
};

module.exports = {
  uploadResume,
  getResumeById,
};
