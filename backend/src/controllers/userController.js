const User = require('../models/User');
const Device = require('../models/Device');
const crypto = require('crypto'); // ডিভাইস আইডির জন্য ৪ ডিজিটের হেক্স জেনারেট করবে
/**
 * @desc    Register / Sync Firebase User Profile with MongoDB
 * @route   POST /api/users/register
 * @access  Public (Called right after Firebase Auth success)
 */

/**
 * Helper: Generates a unique, masked Device ID: AQM-[4-char hex]-2026
 * Checks DB to ensure no duplicate ID is generated.
 */
const generateUniqueDeviceId = async () => {
    let isUnique = false;
    let generatedId = '';

    while (!isUnique) {
        const randomHex = crypto.randomBytes(2).toString('hex').toUpperCase(); // যেমন: B4F9
        generatedId = `AQM-${randomHex}-2026`;

        const existingUser = await User.findOne({ deviceId: generatedId });
        if (!existingUser) {
            isUnique = true;
        }
    }
    return generatedId;
};

const registerOrSyncUser = async (req, res) => {
    try {
        // ফ্রন্টএন্ড থেকে আসা ডাটা ডিস্ট্রাকচারিং
        const { firebaseUid, fullName, email, phone, location, pondName } = req.body;

        // স্কিমার required ফিল্ডগুলোর ভ্যালিডেশন চেক
        if (!firebaseUid || !fullName || !email) {
            return res.status(400).json({
                success: false,
                message: 'Firebase UID, Full Name, and Email are required fields.'
            });
        }

        // ইউজার অলরেডি মঙ্গোডিবি-তে এক্সিস্ট করে কি না চেক করা (নিরাপত্তার জন্য)
        let user = await User.findOne({ firebaseUid });

        if (user) {
            return res.status(200).json({
                success: true,
                message: 'User profile already synced with MongoDB.',
                data: user
            });
        }

        // ডাইনামিক ডিভাইস আইডি জেনারেশন
        const generatedDeviceId = await generateUniqueDeviceId();

        // স্কিমা অনুযায়ী নতুন ইউজার অবজেক্ট তৈরি
        user = new User({
            firebaseUid,
            fullName,
            email,
            phone: phone || "",
            location: location || "",
            pondName: pondName || "My Tilapia Pond",
            deviceId: generatedDeviceId, // অটো-জেনারেটেড আইডি অ্যাসাইন হলো
            deviceStatus: 'pending'      // নতুন ইউজার ডিফল্টভাবে 'pending' থাকবে
        });

        // ডাটাবেজে সেভ করা
        await user.save();

        res.status(201).json({
            success: true,
            message: 'User profile successfully synced with Aqua Mate DB!',
            data: user
        });

    } catch (error) {
        console.error('Error in User Onboarding API:', error.message);
        res.status(500).json({
            success: false,
            message: 'Server Error during user synchronization.',
            error: error.message
        });
    }
};

// ১. এডমিন টেবিলের জন্য সব ইউজারের ডিভাইস ডেটা নিয়ে আসা
const getAllDevicesForAdmin = async (req, res) => {
    try {
        // ডাটাবেজ থেকে শুধু প্রয়োজনীয় ফিল্ডগুলো ফিল্টার করে আনব
        const devices = await User.find({}, 'fullName email deviceId deviceStatus pondName');
        res.status(200).json({ success: true, data: devices });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// ২. এডমিনের ক্লিকে ডিভাইসের স্ট্যাটাস (active/pending/blocked) আপডেট করা
const updateDeviceStatus = async (req, res) => {
    try {
        const { deviceId, status } = req.body; // status = 'active', 'pending' or 'blocked'

        if (!['active', 'pending', 'blocked'].includes(status)) {
            return res.status(400).json({ success: false, message: 'Invalid status value' });
        }

        const updatedUser = await User.findOneAndUpdate(
            { deviceId },
            { deviceStatus: status },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ success: false, message: 'Device not found' });
        }
        await Device.findOneAndUpdate(
            { deviceId },
            { deviceStatus: status, userEmail: updatedUser.email },
            { upsert: true, new: true }
        );
        res.status(200).json({
            success: true,
            message: `Device status successfully updated to ${status}!`,
            data: updatedUser
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
const getUserProfile = async (req, res) => {
    try {
        const firebaseUid = req.user.firebaseUid || req.user.uid;
        const email = req.user.email;

        let userDoc = await User.findOne({
            $or: [{ firebaseUid }, { email }]
        });

        if (!userDoc) {
            return res.status(404).json({
                success: false,
                message: 'User profile not found.'
            });
        }

        res.status(200).json({
            success: true,
            data: userDoc
        });
    } catch (error) {
        console.error('Fetch Profile Error:', error.message);
        res.status(500).json({ success: false, message: 'Server error while fetching profile.' });
    }
};

/**
 * @desc    Update user profile & requesting device linking
 * @route   PATCH /api/users/profile
 * @access  Private (Firebase Auth)
 */
const updateUserProfile = async (req, res) => {
    try {
        const firebaseUid = req.user.firebaseUid || req.user.uid;
        const email = req.user.email;
        const { phone, location, pondName, newDeviceId } = req.body;

        const updateData = {};
        if (phone !== undefined) updateData.phone = phone;
        if (location !== undefined) updateData.location = location;
        if (pondName !== undefined) updateData.pondName = pondName;

        // Device Binding Request
        if (newDeviceId) {
            updateData.deviceId = newDeviceId.trim();
            updateData.deviceStatus = 'pending'; // Requires admin approval
        }

        const updatedUser = await User.findOneAndUpdate(
            { $or: [{ firebaseUid }, { email }] },
            { $set: updateData },
            { new: true, runValidators: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ success: false, message: 'User profile not found.' });
        }

        res.status(200).json({
            success: true,
            message: 'Profile updated successfully!',
            data: updatedUser
        });
    } catch (error) {
        console.error('Update Profile Error:', error.message);
        res.status(500).json({ success: false, message: 'Server error while updating profile.' });
    }
};

module.exports = {
    registerOrSyncUser,
    getAllDevicesForAdmin,
    updateDeviceStatus,
    getUserProfile,
    updateUserProfile
};