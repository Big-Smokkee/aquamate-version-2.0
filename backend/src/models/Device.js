const mongoose = require('mongoose');

/**
 * UPDATED DEVICE Model for Classroom/Thesis Demo Multi-tenancy.
 * Allows a single physical ESP32 hardware to be virtually mapped to multiple distinct users.
 */
const DeviceSchema = new mongoose.Schema({
    // deviceId remains the Unique Primary Key (e.g., AQM-device-003-2026)
    deviceId: {
        type: String,
        required: [true, 'Device ID is required'],
        unique: true,
        trim: true,
        index: true
    },
    // REMOVED unique: true to allow reusing the same ESP32 MAC address across multiple test users
    deviceHardwareId: {
        type: String,
        required: [true, 'Device Hardware ID (MAC Address) is required'],
        trim: true
    },
    deviceStatus: {
        type: String,
        required: [true, 'Device status is required'],
        enum: ['pending', 'active', 'inactive'],
        default: 'pending'
    },
    registrationDate: {
        type: Date,
        default: Date.now
    },
    adminId: {
        type: String,
        required: [true, 'Admin ID reference is required'],
        index: true
    },
    userId: {
        type: String,
        default: null,
        index: true
    }
}, {
    versionKey: false
});

module.exports = mongoose.model('Device', DeviceSchema);