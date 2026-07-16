// tests/test-admin.js
// রান করার কমান্ড: node tests/test-admin.js

const testAdminAPI = async () => {
    try {
        console.log("=== 🚀 Testing Admin Device Dashboard & Activation ===");

        // ১. প্রথমে এডমিন টেবিলের জন্য সব ডিভাইসের তালিকা নিয়ে আসা
        const getResponse = await fetch('http://localhost:5000/api/users/admin/devices');
        const getResult = await getResponse.json();
        console.log("\n1. Admin Table Data Fetched Successfully:");
        console.log(JSON.stringify(getResult, null, 2));

        if (getResult.success && getResult.data.length > 0) {
            // তোমার ডেটাবেজের প্রথম ডিভাইস আইডিটি টার্গেট করছি টেস্টের জন্য
            const targetDevice = getResult.data[0].deviceId;
            console.log(`\n--------------------------------------------`);
            console.log(`Targeting Device: ${targetDevice} for activation...`);

            // ২. ডিভাইস স্ট্যাটাস পরিবর্তন করে 'active' করা
            const updateResponse = await fetch('http://localhost:5000/api/users/admin/device-status', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    deviceId: targetDevice,
                    status: 'active' // পেন্ডিং থেকে এক ক্লিকে একটিভ!
                })
            });
            const updateResult = await updateResponse.json();
            console.log("\n2. Activation Response:");
            console.log(JSON.stringify(updateResult, null, 2));
        } else {
            console.log("\n⚠️ DB-তে কোনো ইউজার বা ডিভাইস পাওয়া যায়নি। আগে রেজিস্ট্রেশন এপিআই রান করো!");
        }
    } catch (err) {
        console.error("\n❌ Test failed with error:", err.message);
    }
};

testAdminAPI();