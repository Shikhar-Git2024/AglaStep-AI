const express = require('express');
const router = express.Router();
const assessmentController = require('../controllers/assessmentController');

router.post('/', assessmentController.createAssessment);
router.post('/:id/submit', assessmentController.submitAssessment);

module.exports = router;
