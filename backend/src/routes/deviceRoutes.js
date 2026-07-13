const express = require('express');
const router = express.Router();
const { activateDevice } = require('../controllers/deviceController');

// POST request for Classroom Virtual Device Activation
router.post('/activate', activateDevice);

module.exports = router;