// tests/make-admin.js
// রান করার কমান্ড: node tests/make-admin.js

const admin = require('firebase-admin');
const serviceAccount = require('../serviceAccountKey.json'); // আগের ধাপে নামানো ফাইলটি

// ফায়ারবেজ এডমিন ইনিশিয়ালাইজ করা
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const makeUserAdmin = async (email) => {
    try {
        console.log(`\n=== 🔐 Attempting to make ${email} an Admin ===`);

        // ১. ইমেইল দিয়ে ফায়ারবেজ থেকে ইউজারকে খুঁজে বের করা
        const user = await admin.auth().getUserByEmail(email);

        // ২. ইউজারের টোকেনে 'admin: true' নামক Custom Claim সেট করা
        await admin.auth().setCustomUserClaims(user.uid, { admin: true });

        console.log(`\n✅ Success! ${email} is now an Admin.`);
        console.log(`User UID: ${user.uid}`);
        console.log(`claims: { admin: true } has been set successfully.`);
        console.log(`\n💡 Note: If the user is already logged in on the frontend, they need to log out and log back in (or force token refresh) to see the changes.`);

        process.exit(0);
    } catch (error) {
        console.error(`\n❌ Failed to set admin claim:`, error.message);
        process.exit(1);
    }
};

// 🔴 তোমার টেস্ট ইউজারের ইমেইলটি নিচে বসিয়ে দাও
const testUserEmail = 'aquamate.admin.bd@gmail.com';
makeUserAdmin(testUserEmail);