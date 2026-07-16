// middlewares/adminMiddleware.js
const admin = require('firebase-admin');
const serviceAccount = require('../../serviceAccountKey.json');

// ফায়ারবেজ এডমিন অ্যাপটি অলরেডি ইনিশিয়ালাইজড না থাকলে ইনিশিয়ালাইজ করবে
if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
}

/**
 * Express Middleware to verify Firebase ID Token and check for Admin Claim
 */
const verifyAdmin = async (req, res, next) => {
    try {
        // ১. রিকোয়েস্ট হেডার থেকে Bearer টোকেনটি নেওয়া
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ success: false, message: 'Access Denied: No Token Provided!' });
        }

        const token = authHeader.split(' ')[1];

        // ২. ফায়ারবেজ দিয়ে টোকেনটি ভেরিফাই করা
        const decodedToken = await admin.auth().verifyIdToken(token);

        // ৩. টোকেনের ভেতরে Custom Admin Claim (সিল) আছে কি না চেক করা
        if (decodedToken.admin === true) {
            req.user = decodedToken; // ইউজারের ডাটা রিকোয়েস্টে পাস করে দেওয়া হলো
            return next(); // এডমিন ভেরিফাইড, পরবর্তী কন্ট্রোলারে যাওয়ার অনুমতি দেওয়া হলো
        } else {
            return res.status(403).json({ success: false, message: 'Access Denied: You are not an Admin!' });
        }

    } catch (error) {
        console.error('Admin Middleware Error:', error.message);
        return res.status(401).json({ success: false, message: 'Invalid or Expired Token!' });
    }
};

module.exports = { verifyAdmin };