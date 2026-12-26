const Alert = require('../models/Alert');
const User = require('../models/User');

/**
 * @desc    Get all alerts for the currently logged-in user or their assigned device
 * @route   GET /api/alerts/my-alerts
 */
const getUserAlerts = async (req, res) => {
    try {
        const currentUid = req.user.firebaseUid || req.user.uid || req.user.user_id;
        const currentEmail = req.user.email;

        // 1. Current logged-in user profile fetch in MongoDB
        const userDoc = await User.findOne({
            $or: [
                { firebaseUid: currentUid },
                { email: currentEmail }
            ]
        });

        // 2. Smart Multi-matching conditions setup
        const conditions = [];

        if (currentUid) conditions.push({ userId: currentUid });
        if (currentEmail) conditions.push({ userId: currentEmail });

        if (userDoc) {
            if (userDoc.firebaseUid) conditions.push({ userId: userDoc.firebaseUid });
            if (userDoc._id) conditions.push({ userId: userDoc._id.toString() });
            if (userDoc.deviceId) conditions.push({ deviceId: userDoc.deviceId });
        }

        console.log("🔍 Fetching Alerts for User:", currentEmail, "| Device:", userDoc?.deviceId);

        // 3. Je kono ekta condition match korlei Alert chole ashbe
        const alerts = await Alert.find({ $or: conditions }).sort({ alertTime: -1 });

        console.log(`✅ Total Alerts Found & Sent to UI: ${alerts.length}`);

        res.status(200).json({
            success: true,
            count: alerts.length,
            data: alerts
        });
    } catch (error) {
        console.error('Fetch Alerts Error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching alerts.',
            error: error.message
        });
    }
};

/**
 * @desc    Mark an alert status as 'read'
 * @route   PATCH /api/alerts/:alertId/read
 */
const markAlertAsRead = async (req, res) => {
    try {
        const { alertId } = req.params;

        const updatedAlert = await Alert.findOneAndUpdate(
            { alertId: alertId.trim() },
            { alertStatus: 'resolved-manual' }, // 🎯 Set status to resolved-manual
            { new: true }
        );

        if (!updatedAlert) {
            return res.status(404).json({ success: false, message: 'Alert record not found.' });
        }

        res.status(200).json({
            success: true,
            message: 'Alert marked as manually resolved successfully.',
            data: updatedAlert
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};


/**
 * @desc    Create manual alert (For testing)
 * @route   POST /api/alerts/create
 */
const createAlert = async (req, res) => {
    try {
        const newAlert = new Alert(req.body);
        await newAlert.save();
        res.status(201).json({ success: true, data: newAlert });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = {
    getUserAlerts,
    markAlertAsRead,
    createAlert
};