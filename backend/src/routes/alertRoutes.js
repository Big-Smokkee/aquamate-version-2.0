const express = require('express');
const router = express.Router();
const alertController = require('../controllers/alertController');
const authImport = require('../middlewares/authMiddleware');

// 🎯 SAFE AUTH RESOLVER: অবজেক্ট বা ফাংশন যেভাবেই থাকুক, হ্যান্ডেল করবে
const authMiddleware = typeof authImport === 'function'
    ? authImport
    : (authImport.authMiddleware || authImport.verifyToken || authImport.default);

// 🎯 Controller Functions Extract
const getUserAlerts = alertController.getUserAlerts;
const markAlertAsRead = alertController.markAlertAsRead;
const createAlert = alertController.createAlert;

// Routes definitions
router.get('/my-alerts', authMiddleware, getUserAlerts);
router.patch('/:alertId/read', authMiddleware, markAlertAsRead);
router.post('/create', createAlert);

module.exports = router;