const User = require('../models/User');

/**
 * @desc    Register / Sync Firebase User Profile with MongoDB
 * @route   POST /api/users/register
 * @access  Public (Called right after Firebase Auth success)
 */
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

        // স্কিমা অনুযায়ী নতুন ইউজার অবজেক্ট তৈরি
        user = new User({
            firebaseUid,
            fullName,
            email,
            phone: phone || "",
            location: location || "",
            pondName: pondName || "My Tilapia Pond" // ফ্রন্টএন্ড খালি থাকলে স্কিমার ডি符合 ভ্যালু নেবে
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

module.exports = {
    registerOrSyncUser
};