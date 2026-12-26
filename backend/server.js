const userRoutes = require('./src/routes/userRoutes.js');
const deviceRoutes = require('./src/routes/deviceRoutes');
const sensorDataRoutes = require('./src/routes/sensorDataRoutes');
const alertRoutes = require('./src/routes/alertRoutes');

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db.js');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- Connect MongoDB Atlas Database ---
connectDB();

// --- Middlewares Configuration ---
app.use(cors()); // Enables cross-origin sharing for your Vite frontend
app.use(express.json()); // Allows the server to parse JSON payloads automatically
app.use('/api/users', userRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/sensor-data', sensorDataRoutes);
app.use('/api/alerts', alertRoutes);
// --- Base Health Check Route ---
app.get('/', (value, res) => {
    res.status(200).json({
        status: "Success",
        message: "Aqua Mate Core Backend Engine is Live & Running!",
        timestamp: new Date().toISOString()
    });
});

// --- Server Ignition ---
app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(`🚀 Aqua Mate Server ignited successfully!`);
    console.log(`📡 Listening on port: http://localhost:${PORT}`);
    console.log(`===============================================`);
});