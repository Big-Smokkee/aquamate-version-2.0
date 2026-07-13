const express = require('express');
const router = express.Router();
const { logSensorData } = require('../controllers/sensorDataController');

// ESP32 এই এন্ডপয়েন্টে POST রিকোয়েস্ট পাঠাবে
router.post('/log', logSensorData);

module.exports = router;