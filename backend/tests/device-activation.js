// test-device.js

const testActivation = async () => {
    try {
        console.log("📡 Sending activation request to backend...");

        const response = await fetch('http://localhost:5000/api/devices/activate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                // ⚠️ মঙ্গোডিবি এটলাসের users টেবিল থেকে আনা আসল firebaseUid এখানে বসাও:
                userId: "UxqFEUtEOLMCcxBHrUromvVpU4P2",

                // এটলাসের devices টেবিলে যে ভার্চুয়াল আইডি পুশ করেছ, সেটা:
                deviceId: "AQM-device-003-2026"
            })
        });

        const data = await response.json();
        console.log("\n🎯 --- SERVER RESPONSE ---");
        console.log(JSON.stringify(data, null, 2));

    } catch (error) {
        console.error("❌ Error running the test script:", error.message);
    }
};

// রান করার জন্য ফাংশন কল
testActivation();