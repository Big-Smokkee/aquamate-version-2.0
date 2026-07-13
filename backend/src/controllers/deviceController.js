const Device = require('../models/Device');
const User = require('../models/User');

/**
 * @desc    Activate a virtual classroom device for a student/user
 * @route   POST /api/devices/activate
 * @access  Private
 */
const activateDevice = async (req, res) => {
    try {
        const { userId, deviceId } = req.body; // Schema অনুযায়ী userId ব্যবহার করা হয়েছে

        // ১. ইনপুট ভ্যালিডেশন
        if (!userId || !deviceId) {
            return res.status(400).json({
                success: false,
                message: 'Both userId and deviceId are required.'
            });
        }

        // ২. ইউজার মঙ্গোডিবি-তে আছে কিনা চেক করা
        const user = await User.findOne({ firebaseUid: userId });
        if (!user) {
            return res.status(444).json({
                success: false,
                message: 'User profile not found in MongoDB. Please register first.'
            });
        }

        // ৩. অ্যাডমিনের তৈরি করা ভার্চুয়াল ডিভাইস স্লটটি খুঁজে বের করা
        const device = await Device.findOne({ deviceId: deviceId.trim() });
        if (!device) {
            return res.status(404).json({
                success: false,
                message: 'Virtual Device ID not found. Ensure your Admin/Teacher has pre-registered this slot.'
            });
        }

        // ৪. এই ভার্চুয়াল স্লটটি অন্য কেউ অলরেডি ক্লেম করেছে কিনা চেক করা
        if (device.userId && device.userId !== userId) {
            return res.status(400).json({
                success: false,
                message: 'This specific Virtual Device slot is already activated by another student.'
            });
        }

        // ৫. স্টুডেন্ট যদি আগের কোনো ভার্চুয়াল ডিভাইস ছেড়ে নতুনটায় আসতে চায় (Clean up old link)
        if (user.deviceId && user.deviceId !== deviceId) {
            await Device.findOneAndUpdate(
                { deviceId: user.deviceId },
                { deviceStatus: 'inactive', userId: null }
            );
        }

        // ৬. ভার্চুয়াল স্লটটি ইউজারের নামে বুকড ও অ্যাক্টিভ করা
        device.deviceStatus = 'active';
        device.userId = userId;
        await device.save();

        // ৭. ইউজারের মঙ্গোডিবি প্রোফাইলে deviceId আপডেট করা
        user.deviceId = deviceId.trim();
        await user.save();

        res.status(200).json({
            success: true,
            message: 'Classroom Demo Device successfully activated and virtually mapped!',
            data: {
                user,
                device
            }
        });

    } catch (error) {
        console.error('Classroom Device Activation Error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error during device activation.',
            error: error.message
        });
    }
};

module.exports = {
    activateDevice
};