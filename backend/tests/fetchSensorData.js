// test-fetch.js

const targetDeviceId = "AQM-device-003-2026"; // তোমার অ্যাক্টিভেটেড ডিভাইস আইডি

const runFetchTests = async () => {
    try {
        console.log("🚀 Starting Task 4 API Tests...\n");

        // --- টেস্ট ১: লেটেস্ট সেন্সর ডাটা রিকোয়েস্ট ---
        console.log(`📡 1. Fetching LATEST data for device: ${targetDeviceId}`);
        const latestResponse = await fetch(`http://localhost:5000/api/sensor-data/latest/${targetDeviceId}`);
        const latestJson = await latestResponse.json();
        console.log("🎯 LATEST DATA RESPONSE:", JSON.stringify(latestJson, null, 2));
        console.log("\n------------------------------------------------------------\n");

        // --- টেস্ট ২: ডিফল্ট হিস্টোরি ডাটা (বিগত ৭ দিন) ---
        console.log(`📊 2. Fetching HISTORICAL data (Default last 7 days) for device: ${targetDeviceId}`);
        const historyResponse = await fetch(`http://localhost:5000/api/sensor-data/history/${targetDeviceId}`);
        const historyJson = await historyResponse.json();
        console.log(`🎯 HISTORY DATA RESPONSE (Found ${historyJson.count || 0} records):`, JSON.stringify(historyJson, null, 2));
        console.log("\n------------------------------------------------------------\n");

        // --- টেস্ট ৩: নির্দিষ্ট ডেট ফিল্টার দিয়ে হিস্টোরি ডাটা ---
        const sampleQuery = "?startDate=2026-07-01&endDate=2026-07-31";
        console.log(`📅 3. Fetching HISTORICAL data with Date Filter: ${sampleQuery}`);
        const filterResponse = await fetch(`http://localhost:5000/api/sensor-data/history/${targetDeviceId}${sampleQuery}`);
        const filterJson = await filterResponse.json();
        console.log(`🎯 FILTERED DATA RESPONSE (Found ${filterJson.count || 0} records):`, JSON.stringify(filterJson, null, 2));

    } catch (error) {
        console.error("❌ Fetch test script failed:", error.message);
    }
};

runFetchTests();