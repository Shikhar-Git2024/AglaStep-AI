const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');
const upload = require('../middleware/uploadMiddleware');

router.post('/upload', upload.single('resume'), resumeController.uploadResume);
router.get('/:id', resumeController.getResumeById);

module.exports = router;
