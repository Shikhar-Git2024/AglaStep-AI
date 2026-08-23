const express = require('express');
const router = express.Router();
const interviewController = require('../controllers/interviewController');

router.post('/', interviewController.createInterviewSession);
router.post('/:id/answer', interviewController.submitAnswer);

module.exports = router;
