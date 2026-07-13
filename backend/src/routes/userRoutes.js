const express = require('express');
const router = express.Router();
const { registerOrSyncUser } = require('../controllers/userController.js');

// POST rquest mapping for onboarding
router.post('/register', registerOrSyncUser);

module.exports = router;