const express = require('express');
const router = express.Router();
const challengeController = require('../controllers/Challenge');
const authMiddleware = require('../middleware/auth'); 


router.post('/', authMiddleware, challengeController.createChallenge);
router.get('/', challengeController.getChallenges);
router.post('/:id/join', authMiddleware, challengeController.joinChallenge);
router.post('/:id/progress', authMiddleware, challengeController.updateProgress);

module.exports = router;
