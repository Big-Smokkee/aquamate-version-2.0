const express = require('express');
const router = express.Router();
const {
    registerOrSyncUser,
    getUserProfile,
    updateUserProfile,
    getAllDevicesForAdmin,
    updateDeviceStatus
} = require('../controllers/userController.js');

// 🔒 মিডলওয়্যারগুলো ইমপোর্ট করলাম
const { verifyAdmin } = require('../middlewares/adminMiddleware.js');
const { verifyToken } = require('../middlewares/authMiddleware.js'); // 👈 এই নতুন লাইনটি যোগ করো

// POST request mapping for onboarding (Public)
router.post('/register', registerOrSyncUser);

// 🎯 ইউজার প্রোফাইল এন্ডপয়েন্ট (এখন এটি পুরোপুরি সুরক্ষিত!)
router.get('/profile', verifyToken, getUserProfile); // 👈 এখানে verifyToken বসিয়ে দিলাম
router.patch('/profile', verifyToken, updateUserProfile);

// 🖥️ Admin Endpoints
router.get('/admin/devices', verifyAdmin, getAllDevicesForAdmin);
router.put('/admin/device-status', verifyAdmin, updateDeviceStatus);

module.exports = router;