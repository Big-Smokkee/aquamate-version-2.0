const SensorData = require('../models/SensorData');
const Device = require('../models/Device');

/**
 * @desc    Receive sensor streams from ESP32 and log to DB (Only if active)
 * @route   POST /api/sensor-data/log
 * @access  Public (Called by ESP32)
 */
const logSensorData = async (req, res) => {
    try {
        const { deviceId, temperature, ph, turbidity, humidity, waterLevel } = req.body;

        // ১. রিকোয়েস্টে ডিভাইস আইডি আছে কিনা চেক
        if (!deviceId) {
            return res.status(400).json({
                success: false,
                message: 'Device ID is required to log data.'
            });
        }

        // ২. চেক করা—ডিভাইসটি ডাটাবেজে আছে এবং সেটির স্ট্যাটাস 'active' কি না
        const activeDevice = await Device.findOne({ deviceId: deviceId.trim(), deviceStatus: 'active' });

        // তোমার শর্ত: ইউজার একটিভেট না করা পর্যন্ত কোনো ডেটা সিস্টেমে আসবে না
        if (!activeDevice) {
            return res.status(403).json({
                success: false,
                message: 'Data rejected. This Device ID is either invalid or not activated by any user yet.'
            });
        }

        // ৩. ডিভাইস অ্যাক্টিভ থাকলে নতুন সেন্সর ডাটা ক্রিয়েট করা
        const newRecord = new SensorData({
            deviceId: deviceId.trim(),
            temperature,
            ph,
            turbidity,
            humidity,
            waterLevel
        });

        await newRecord.save();

        res.status(201).json({
            success: true,
            message: 'Sensor data logged successfully!',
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

module.exports = {
    logSensorData
};