const User = require('../models/User');
const Device = require('../models/Device');
const crypto = require('crypto');

const ALLOWED_STATUSES = ['active', 'pending', 'blocked'];

/**
 * Helper: Generates a unique Device ID: AQM-[4-char hex]-2026
 */
const generateUniqueDeviceId = async () => {
    for (let i = 0; i < 25; i++) {
        const randomHex = crypto.randomBytes(2).toString('hex').toUpperCase();
        const candidate = `AQM-${randomHex}-2026`;

        const [existingUser, existingDevice] = await Promise.all([
            User.exists({ deviceId: candidate }),
            Device.exists({ deviceId: candidate })
        ]);

        if (!existingUser && !existingDevice) {
            return candidate;
        }
    }
    return `AQM-${crypto.randomBytes(4).toString('hex').toUpperCase()}-2026`;
};

/**
 * Helper: Safely syncs Device collection without crashing on schema/index issues
 */
const syncDeviceRecord = async ({ deviceId, user, status }) => {
    if (!deviceId || !user) return null;

    const payload = {
        deviceId,
        userId: user._id,
        firebaseUid: user.firebaseUid,
        userEmail: user.email,
        pondName: user.pondName || 'My Tilapia Pond'
    };

    if (status) {
        payload.deviceStatus = status;
    }

    try {
        return await Device.findOneAndUpdate(
            { deviceId },
            {
                $set: payload,
                $setOnInsert: { createdAt: new Date() }
            },
            { upsert: true, new: true }
        );
    } catch (err) {
        console.error('Device sync warning:', err.message);
        return null;
    }
};

/**
 * @desc    Register / Sync Firebase User Profile with MongoDB
 * @route   POST /api/users/register
 */
const registerOrSyncUser = async (req, res) => {
    try {
        const { firebaseUid, fullName, email, phone, location, pondName } = req.body;

        if (!firebaseUid || !email) {
            return res.status(400).json({
                success: false,
                message: 'Firebase UID and Email are required fields.'
            });
        }

        const normalizedUid = String(firebaseUid).trim();
        const normalizedEmail = String(email).trim().toLowerCase();
        const safeName = (fullName && String(fullName).trim()) || normalizedEmail.split('@')[0] || 'Farmer';

        let user = await User.findOne({
            $or: [{ firebaseUid: normalizedUid }, { email: normalizedEmail }]
        });

        if (user) {
            let changed = false;

            if (!user.firebaseUid) {
                user.firebaseUid = normalizedUid;
                changed = true;
            }
            if (!user.email) {
                user.email = normalizedEmail;
                changed = true;
            }
            if (!user.fullName && safeName) {
                user.fullName = safeName;
                changed = true;
            }
            if (!user.deviceId) {
                user.deviceId = await generateUniqueDeviceId();
                user.deviceStatus = user.deviceStatus || 'pending';
                changed = true;
            }
            if (!user.deviceStatus) {
                user.deviceStatus = 'pending';
                changed = true;
            }
            if (phone && !user.phone) {
                user.phone = String(phone).trim();
                changed = true;
            }
            if (location && !user.location) {
                user.location = String(location).trim();
                changed = true;
            }
            if (pondName && !user.pondName) {
                user.pondName = String(pondName).trim();
                changed = true;
            }

            if (changed) {
                await user.save();
            }

            await syncDeviceRecord({
                deviceId: user.deviceId,
                user,
                status: user.deviceStatus
            });

            return res.status(200).json({
                success: true,
                message: 'User profile synced with MongoDB.',
                data: user
            });
        }

        const generatedDeviceId = await generateUniqueDeviceId();

        user = new User({
            firebaseUid: normalizedUid,
            fullName: safeName,
            email: normalizedEmail,
            phone: phone ? String(phone).trim() : '',
            location: location ? String(location).trim() : '',
            pondName: pondName ? String(pondName).trim() : 'My Tilapia Pond',
            deviceId: generatedDeviceId,
            deviceStatus: 'pending'
        });

        await user.save();

        await syncDeviceRecord({
            deviceId: generatedDeviceId,
            user,
            status: 'pending'
        });

        return res.status(201).json({
            success: true,
            message: 'User profile successfully synced with Aqua Mate DB!',
            data: user
        });
    } catch (error) {
        if (error?.code === 11000) {
            const fallbackUser = await User.findOne({
                $or: [
                    { email: String(req.body?.email || '').trim().toLowerCase() },
                    { firebaseUid: String(req.body?.firebaseUid || '').trim() }
                ]
            });

            if (fallbackUser) {
                if (!fallbackUser.deviceId) {
                    fallbackUser.deviceId = await generateUniqueDeviceId();
                    fallbackUser.deviceStatus = fallbackUser.deviceStatus || 'pending';
                    await fallbackUser.save();
                }
                await syncDeviceRecord({
                    deviceId: fallbackUser.deviceId,
                    user: fallbackUser,
                    status: fallbackUser.deviceStatus || 'pending'
                });
                return res.status(200).json({
                    success: true,
                    message: 'User profile recovered and synced.',
                    data: fallbackUser
                });
            }
        }

        console.error('Error in User Onboarding API:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Server Error during user synchronization.',
            error: error.message
        });
    }
};

// ১. এডমিন টেবিলের জন্য সব ইউজারের ডিভাইস ডেটা নিয়ে আসা
const getAllDevicesForAdmin = async (req, res) => {
    try {
        const devices = await User.find(
            {},
            'fullName email deviceId deviceStatus pondName createdAt'
        ).sort({ createdAt: -1 });

        return res.status(200).json({ success: true, data: devices });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
};

// ২. এডমিনের ক্লিকে ডিভাইসের স্ট্যাটাস (active/pending/blocked) আপডেট করা
const updateDeviceStatus = async (req, res) => {
    try {
        const { deviceId, status } = req.body;
        const normalizedDeviceId = deviceId ? String(deviceId).trim().toUpperCase() : '';

        if (!normalizedDeviceId || !ALLOWED_STATUSES.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status value'
            });
        }

        const updatedUser = await User.findOneAndUpdate(
            { deviceId: normalizedDeviceId },
            { $set: { deviceStatus: status } },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ success: false, message: 'Device not found' });
        }

        await syncDeviceRecord({
            deviceId: normalizedDeviceId,
            user: updatedUser,
            status
        });

        return res.status(200).json({
            success: true,
            message: `Device status successfully updated to ${status}!`,
            data: updatedUser
        });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
};

// ৩. প্রোফাইল আনা (deviceId না থাকলে অটো বানিয়ে দেবে)
const getUserProfile = async (req, res) => {
    try {
        const firebaseUid = req.user?.firebaseUid || req.user?.uid;
        const email = req.user?.email ? String(req.user.email).trim().toLowerCase() : null;

        const conditions = [];
        if (firebaseUid) conditions.push({ firebaseUid });
        if (email) conditions.push({ email });

        if (!conditions.length) {
            return res.status(400).json({ success: false, message: 'Invalid auth payload.' });
        }

        const userDoc = await User.findOne({ $or: conditions });

        if (!userDoc) {
            return res.status(404).json({
                success: false,
                message: 'User profile not found.'
            });
        }

        let changed = false;
        if (firebaseUid && !userDoc.firebaseUid) {
            userDoc.firebaseUid = firebaseUid;
            changed = true;
        }
        if (!userDoc.deviceId) {
            userDoc.deviceId = await generateUniqueDeviceId();
            userDoc.deviceStatus = userDoc.deviceStatus || 'pending';
            changed = true;
        }
        if (changed) {
            await userDoc.save();
        }

        await syncDeviceRecord({
            deviceId: userDoc.deviceId,
            user: userDoc,
            status: userDoc.deviceStatus || 'pending'
        });

        return res.status(200).json({
            success: true,
            data: userDoc
        });
    } catch (error) {
        console.error('Fetch Profile Error:', error.message);
        return res.status(500).json({ success: false, message: 'Server error while fetching profile.' });
    }
};

// ৪. প্রোফাইল ও ডিভাইস বাইন্ডিং আপডেট
const updateUserProfile = async (req, res) => {
    try {
        const firebaseUid = req.user?.firebaseUid || req.user?.uid;
        const email = req.user?.email ? String(req.user.email).trim().toLowerCase() : null;
        const { phone, location, pondName, newDeviceId } = req.body;

        const conditions = [];
        if (firebaseUid) conditions.push({ firebaseUid });
        if (email) conditions.push({ email });

        if (!conditions.length) {
            return res.status(400).json({ success: false, message: 'Invalid auth payload.' });
        }

        const existingUser = await User.findOne({ $or: conditions });
        if (!existingUser) {
            return res.status(404).json({ success: false, message: 'User profile not found.' });
        }

        const updateData = {};
        if (firebaseUid && !existingUser.firebaseUid) updateData.firebaseUid = firebaseUid;
        if (phone !== undefined) updateData.phone = String(phone).trim();
        if (location !== undefined) updateData.location = String(location).trim();
        if (pondName !== undefined) updateData.pondName = String(pondName).trim();

        let targetDeviceId = existingUser.deviceId;
        let targetStatus = existingUser.deviceStatus || 'pending';

        if (newDeviceId && String(newDeviceId).trim()) {
            const cleanedId = String(newDeviceId).trim().toUpperCase();
            const conflict = await User.findOne({
                deviceId: cleanedId,
                _id: { $ne: existingUser._id }
            });

            if (conflict) {
                return res.status(409).json({
                    success: false,
                    message: 'This Device ID is already assigned to another account.'
                });
            }

            updateData.deviceId = cleanedId;
            updateData.deviceStatus = 'pending';
            targetDeviceId = cleanedId;
            targetStatus = 'pending';
        }

        const updatedUser = await User.findByIdAndUpdate(
            existingUser._id,
            { $set: updateData },
            { new: true, runValidators: true }
        );

        await syncDeviceRecord({
            deviceId: targetDeviceId,
            user: updatedUser,
            status: targetStatus
        });

        return res.status(200).json({
            success: true,
            message: 'Profile updated successfully!',
            data: updatedUser
        });
    } catch (error) {
        console.error('Update Profile Error:', error.message);
        return res.status(500).json({ success: false, message: 'Server error while updating profile.' });
    }
};

module.exports = {
    registerOrSyncUser,
    getAllDevicesForAdmin,
    updateDeviceStatus,
    getUserProfile,
    updateUserProfile
};
