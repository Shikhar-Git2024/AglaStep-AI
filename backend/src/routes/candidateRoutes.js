const express = require('express');
const router = express.Router();
const candidateController = require('../controllers/candidateController');

router.get('/me', candidateController.getCandidateProfile);
router.put('/me', candidateController.updateCandidateProfile);
router.post('/target', candidateController.setTarget);
router.get('/target', candidateController.getTarget);

module.exports = router;
