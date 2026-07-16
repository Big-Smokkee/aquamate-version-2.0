// src/middlewares/authMiddleware.js
const admin = require('firebase-admin'); // ফায়ারবেস এডমিন এসডিকে (আশা করি server.js এ এটি ইনিশিয়ালাইজ করা আছে)

const verifyToken = async (req, res, next) => {
    try {
        // ফ্রন্টএন্ড থেকে পাঠানো Authorization হেডারটি ধরা
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: "No token provided, authorization denied!"
            });
        }

        // 'Bearer <token>' থেকে শুধু টোকেন পার্টটুকু আলাদা করা
        const token = authHeader.split(' ')[1];

        // ফায়ারবেস দিয়ে টোকেনটি ভেরিফাই করা
        const decodedToken = await admin.auth().verifyIdToken(token);

        // 🎯 এই লাইনটাই আসল ম্যাজিক! ডিকোড হওয়া ইউজার ডেটা req.user এ সেট করে দেওয়া
        req.user = decodedToken;

        next(); // সব ঠিক থাকলে পরের ফাংশনে (অর্থাৎ কন্ট্রোলারে) পাঠিয়ে দেওয়া
    } catch (error) {
        console.error("Firebase Token Verification Error:", error);
        return res.status(403).json({
            success: false,
            message: "Invalid or expired token!"
        });
    }
};

module.exports = { verifyToken };