const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const gameController = require('../controllers/gameController');

router.post('/color', auth, gameController.colorPredictionRound);
router.post('/aviator', auth, gameController.aviatorSpin);
router.post('/slots', auth, gameController.slotsSpin);

module.exports = router;
