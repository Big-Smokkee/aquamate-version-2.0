const express = require('express');
const router = express.Router();
const { logSensorData, getLatestSensorData, getHistoricalSensorData } = require('../controllers/sensorDataController');

// ১. সেন্সর ডাটা পুশ করার রাউট (Task 3)
router.post('/log', logSensorData);

// ২. লেটেস্ট ১টি ডাটা তুলে আনার রাউট (Task 4 - Dashboard-এর জন্য)
router.get('/latest/:deviceId', getLatestSensorData);

// ৩. হিস্টোরি ডাটা তুলে আনার রাউট (Task 4 - Report-এর জন্য)
router.get('/history/:deviceId', getHistoricalSensorData);

module.exports = router;