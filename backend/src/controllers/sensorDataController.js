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

/**
 * @desc    Get the absolute LATEST single sensor reading for a device
 * @route   GET /api/sensor-data/latest/:deviceId
 * @access  Public
 */
const getLatestSensorData = async (req, res) => {
    try {
        const { deviceId } = req.params;

        // ১. ডাটাবেজ থেকে এই ডিভাইসের সবচেয়ে লেটেস্ট (সর্বশেষ) ১টি রেকর্ড নিয়ে আসা
        const latestData = await SensorData.findOne({ deviceId: deviceId.trim() })
            .sort({ timestamp: -1 }); // -1 মানে Descending বা সবচেয়ে নতুন ডাটা আগে

        if (!latestData) {
            return res.status(404).json({
                success: false,
                message: `No sensor data found for Device ID: ${deviceId}`
            });
        }

        res.status(200).json({
            success: true,
            message: 'Latest sensor data fetched successfully',
            data: latestData
        });

    } catch (error) {
        console.error('Fetch Latest Sensor Data Error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching latest sensor data.',
            error: error.message
        });
    }
};

/**
 * @desc    Get historical sensor data with optional date filtering (Default: Last 7 days)
 * @route   GET /api/sensor-data/history/:deviceId
 * @access  Public
 */
const getHistoricalSensorData = async (req, res) => {
    try {
        const { deviceId } = req.params;
        const { startDate, endDate } = req.query; // কুয়েরি প্যারামিটার থেকে ডেট নেওয়া

        let query = { deviceId: deviceId.trim() };

        // যদি ইউজার ফ্রন্টএন্ড থেকে ডেট ফিল্টার পাঠায়
        if (startDate || endDate) {
            query.timestamp = {};
            if (startDate) {
                query.timestamp.$gte = new Date(startDate + "T00:00:00.000Z"); // ঐ দিনের শুরু থেকে
            }
            if (endDate) {
                query.timestamp.$lte = new Date(endDate + "T23:59:59.999Z"); // ঐ দিনের শেষ পর্যন্ত
            }
        } else {
            // যদি কোনো ডেট না পাঠায়, তবে ডিফল্ট হিসেবে বিগত ৭ দিনের ডাটা দেখাবে
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
            query.timestamp = { $gte: sevenDaysAgo };
        }

        // ডাটাবেজ থেকে কুয়েরি অনুযায়ী ওল্ড-টু-নিউ (Ascending) সর্ট করে ডাটা আনা (চার্টের সুবিধার জন্য)
        const historyData = await SensorData.find(query).sort({ timestamp: 1 });

        res.status(200).json({
            success: true,
            count: historyData.length,
            message: 'Historical sensor data fetched successfully',
            data: historyData
        });

    } catch (error) {
        console.error('Fetch Historical Sensor Data Error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching historical sensor data.',
            error: error.message
        });
    }
};

module.exports = {
    logSensorData,
    getLatestSensorData,
    getHistoricalSensorData
};