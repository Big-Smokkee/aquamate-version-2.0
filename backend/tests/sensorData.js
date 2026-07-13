// test-sensor.js

const sendSensorData = async () => {
    try {
        console.log("🚀 Simulating ESP32 sensor stream to backend...");

        const response = await fetch('http://localhost:5000/api/sensor-data/log', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                deviceId: "AQM-device-003-2026", // টাস্ক-২ তে যেটা এক্টিভ করেছ
                // deviceId: "AQM-device-033-2026", // টাস্ক-২ তে যেটা এক্টিভ করেছ (rejected)
                temperature: 28.5,
                ph: 7.2,
                turbidity: 15.3,
                humidity: 65.0,
                waterLevel: 80.5
            })
        });

        const data = await response.json();
        console.log("\n🎯 --- SERVER RESPONSE ---");
        console.log(JSON.stringify(data, null, 2));

    } catch (error) {
        console.error("❌ Test script error:", error.message);
    }
};

sendSensorData();