const express = require('express');
const router = express.Router();
const recommendationController = require('../controllers/recommendationController');

router.get('/preparation', recommendationController.getPreparation);
router.get('/recommendations', recommendationController.getRecommendations);

module.exports = router;
