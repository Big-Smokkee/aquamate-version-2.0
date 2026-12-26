const getUserAlerts = async (req, res) => {
    try {
        const firebaseUid = req.user.firebaseUid || req.user.uid || req.user._id;

        // ইউজারের ডিভাইস আইডি খুঁজে বের করা
        const User = require('../models/User');
        const userDoc = await User.findOne({
            $or: [{ firebaseUid }, { email: req.user.email }]
        });

        const queryConditions = [{ userId: firebaseUid }];
        if (userDoc && userDoc.deviceId) {
            queryConditions.push({ deviceId: userDoc.deviceId });
        }

        // userId অথবা deviceId যেকোনো একটা মিললেই অ্যালার্ট রিটার্ন করবে
        const alerts = await Alert.find({ $or: queryConditions }).sort({ alertTime: -1 });

        res.status(200).json({
            success: true,
            count: alerts.length,
            data: alerts
        });
    } catch (error) {
        console.error('Fetch Alerts Error:', error.message);
        res.status(500).json({ success: false, error: error.message });
    }
};