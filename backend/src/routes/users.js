const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const userController = require('../controllers/userController');

router.get('/me', auth, userController.getMe);
router.post('/claim-daily', auth, userController.claimDaily);

module.exports = router;
