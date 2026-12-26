const SensorData = require('../models/SensorData');
const User = require('../models/User');
const Alert = require('../models/Alert');

/**
 * 🧠 HELPER FUNCTION: Smart Threshold Check & Auto Alert Generator
 */
const checkAndCreateAlerts = async (data, userId, deviceId) => {
    try {
        const alertsToCreate = [];

        if (data.ph < 6.5) {
            alertsToCreate.push({
                alertId: `ALT-PH-${Date.now()}`,
                alertType: 'Critical',
                alertMessage: `Water pH dropped to ${data.ph}! Water is acidic for fish stock.`,
                alertStatus: 'unread',
                alertTime: new Date(),
                decisionId: 'DSS-PH-LOW',
                userId: userId,
                deviceId: deviceId // 🎯 Saved Device ID
            });
        }
        if (data.temperature > 32.0) {
            alertsToCreate.push({
                alertId: `ALT-TEMP-${Date.now()}`,
                alertType: 'Critical',
                alertMessage: `Water temp reached ${data.temperature}°C! Dangerously hot for aquatic life.`,
                alertStatus: 'unread',
                alertTime: new Date(),
                decisionId: 'DSS-TEMP-HIGH',
                userId: userId,
                deviceId: deviceId // 🎯 Saved Device ID
            });
        }
        if (data.turbidity > 50) {
            alertsToCreate.push({
                alertId: `ALT-TURB-${Date.now()}`,
                alertType: 'Warning',
                alertMessage: `High turbidity detected (${data.turbidity} NTU). Water clarity is low.`,
                alertStatus: 'unread',
                alertTime: new Date(),
                decisionId: 'DSS-TURB-HIGH',
                userId: userId,
                deviceId: deviceId // 🎯 Saved Device ID
            });
        }

        if (alertsToCreate.length > 0) {
            await Alert.insertMany(alertsToCreate);
            console.log(`🚨 Smart Alert Generated: ${alertsToCreate.length} alert(s) saved.`);
        }
    } catch (err) {
        console.error("Error in Smart Alert Generator:", err.message);
    }
};
/**
 * 🧠 SMART ENGINE: Real-time Alert Generation & Auto-Resolution
 */
const checkAndAutoResolveAlerts = async (data, userId, deviceId) => {
    try {
        const alertsToCreate = [];

        // 1. pH Level (Safe: 6.5 - 8.5)
        if (data.ph < 6.5) {
            const existing = await Alert.findOne({ userId, deviceId, decisionId: 'DSS-PH-LOW', alertStatus: { $in: ['active', 'unread'] } });
            if (!existing) {
                alertsToCreate.push({
                    alertId: `ALT-PH-LOW-${Date.now()}`,
                    alertType: 'Critical',
                    alertMessage: `Water pH dropped to ${data.ph}! Slightly acidic for optimal Tilapia breeding.`,
                    alertStatus: 'active',
                    alertTime: new Date(),
                    decisionId: 'DSS-PH-LOW',
                    userId, deviceId
                });
            }
        } else if (data.ph > 8.5) {
            const existing = await Alert.findOne({ userId, deviceId, decisionId: 'DSS-PH-HIGH', alertStatus: { $in: ['active', 'unread'] } });
            if (!existing) {
                alertsToCreate.push({
                    alertId: `ALT-PH-HIGH-${Date.now()}`,
                    alertType: 'Critical',
                    alertMessage: `Water pH elevated to ${data.ph}! High alkalinity detected.`,
                    alertStatus: 'active',
                    alertTime: new Date(),
                    decisionId: 'DSS-PH-HIGH',
                    userId, deviceId
                });
            }
        } else {
            // 🟢 pH নিরাপদ সীমার মধ্যে আসলে আগের সব অ্যাক্টিভ pH অ্যালার্ট অটো-রিজলভ হবে
            await Alert.updateMany(
                { userId, deviceId, decisionId: { $in: ['DSS-PH-LOW', 'DSS-PH-HIGH'] }, alertStatus: { $in: ['active', 'unread'] } },
                { alertStatus: 'resolved-auto' }
            );
        }

        // 2. Temperature (Safe: 25°C - 32°C)
        if (data.temperature > 32.0) {
            const existing = await Alert.findOne({ userId, deviceId, decisionId: 'DSS-TEMP-HIGH', alertStatus: { $in: ['active', 'unread'] } });
            if (!existing) {
                alertsToCreate.push({
                    alertId: `ALT-TEMP-HIGH-${Date.now()}`,
                    alertType: 'Critical',
                    alertMessage: `Water temp reached ${data.temperature}°C! Dangerously hot for aquatic life.`,
                    alertStatus: 'active',
                    alertTime: new Date(),
                    decisionId: 'DSS-TEMP-HIGH',
                    userId, deviceId
                });
            }
        } else if (data.temperature < 25.0) {
            const existing = await Alert.findOne({ userId, deviceId, decisionId: 'DSS-TEMP-LOW', alertStatus: { $in: ['active', 'unread'] } });
            if (!existing) {
                alertsToCreate.push({
                    alertId: `ALT-TEMP-LOW-${Date.now()}`,
                    alertType: 'Warning',
                    alertMessage: `Water temp dropped to ${data.temperature}°C. Metabolism may slow down.`,
                    alertStatus: 'active',
                    alertTime: new Date(),
                    decisionId: 'DSS-TEMP-LOW',
                    userId, deviceId
                });
            }
        } else {
            // 🟢 Temp নিরাপদ সীমার মধ্যে আসলে অটো-রিজলভ হবে
            await Alert.updateMany(
                { userId, deviceId, decisionId: { $in: ['DSS-TEMP-HIGH', 'DSS-TEMP-LOW'] }, alertStatus: { $in: ['active', 'unread'] } },
                { alertStatus: 'resolved-auto' }
            );
        }

        // 3. Turbidity (Safe: < 50 NTU)
        if (data.turbidity > 50) {
            const existing = await Alert.findOne({ userId, deviceId, decisionId: 'DSS-TURB-HIGH', alertStatus: { $in: ['active', 'unread'] } });
            if (!existing) {
                alertsToCreate.push({
                    alertId: `ALT-TURB-${Date.now()}`,
                    alertType: 'Warning',
                    alertMessage: `Suspended solids reached ${data.turbidity} NTU. Water clarity is low.`,
                    alertStatus: 'active',
                    alertTime: new Date(),
                    decisionId: 'DSS-TURB-HIGH',
                    userId, deviceId
                });
            }
        } else {
            // 🟢 Turbidity নিরাপদ সীমার মধ্যে আসলে অটো-রিজলভ হবে
            await Alert.updateMany(
                { userId, deviceId, decisionId: 'DSS-TURB-HIGH', alertStatus: { $in: ['active', 'unread'] } },
                { alertStatus: 'resolved-auto' }
            );
        }

        if (alertsToCreate.length > 0) {
            await Alert.insertMany(alertsToCreate);
            console.log(`🚨 Smart Alert Engine: ${alertsToCreate.length} new alert(s) generated.`);
        }
    } catch (err) {
        console.error("Error in Smart Alert Engine:", err.message);
    }
};

/**
 * @desc    Receive sensor streams from ESP32 & Auto Trigger Alerts
 * @route   POST /api/sensor-data/log
 */
const logSensorData = async (req, res) => {
    try {
        const { deviceId, temperature, ph, turbidity, humidity, waterLevel } = req.body;

        if (!deviceId) {
            return res.status(400).json({
                success: false,
                message: 'Device ID is required to log data.'
            });
        }

        const activeUser = await User.findOne({ deviceId: deviceId.trim(), deviceStatus: 'active' });

        if (!activeUser) {
            return res.status(403).json({
                success: false,
                message: 'Data rejected. Device ID is invalid or not activated by admin.'
            });
        }

        const newRecord = new SensorData({
            deviceId: deviceId.trim(),
            temperature,
            ph,
            turbidity,
            humidity,
            waterLevel
        });

        await newRecord.save();

        const targetUserId = activeUser.firebaseUid || activeUser._id.toString();
        // Smart Auto-Resolve + Alert Generator Trigger
        await checkAndAutoResolveAlerts(newRecord, targetUserId, deviceId.trim());

        res.status(201).json({
            success: true,
            message: 'Sensor data logged and smart alerts evaluated successfully!',
            data: newRecord
        });

    } catch (error) {
        console.error('Sensor Data Logging Error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error while saving sensor data.',
            error: error.message
        });
    }
};

/**
 * @desc    Get latest sensor data for a device
 * @route   GET /api/sensor-data/latest/:deviceId
 */
const getLatestSensorData = async (req, res) => {
    try {
        const { deviceId } = req.params;
        const latestData = await SensorData.findOne({ deviceId: deviceId.trim() }).sort({ timestamp: -1 });

        if (!latestData) {
            return res.status(404).json({
                success: false,
                message: 'No sensor data found for this device ID.'
            });
        }

        res.status(200).json({
            success: true,
            data: latestData
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

/**
 * @desc    Get historical sensor data
 * @route   GET /api/sensor-data/history/:deviceId
 */
const getHistoricalSensorData = async (req, res) => {
    try {
        const { deviceId } = req.params;
        const { startDate, endDate } = req.query;

        let query = { deviceId: deviceId.trim() };

        if (startDate || endDate) {
            query.timestamp = {};
            if (startDate) {
                query.timestamp.$gte = new Date(startDate + "T00:00:00.000Z");
            }
            if (endDate) {
                query.timestamp.$lte = new Date(endDate + "T23:59:59.999Z");
            }
        }

        const historyData = await SensorData.find(query).sort({ timestamp: 1 });

        res.status(200).json({
            success: true,
            count: historyData.length,
            data: historyData
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = {
    logSensorData,
    getLatestSensorData,
    getHistoricalSensorData
};