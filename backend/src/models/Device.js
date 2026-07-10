const mongoose = require('mongoose');

/**
 * DEVICE Model - Maps 1:1 with the provided ER Diagram.
 * Represents the IoT hardware node (ESP32) and its operational status in the pond.
 */
const DeviceSchema = new mongoose.Schema({
    // deviceId acts as the Primary Key (PK) for the application logic
    deviceId: {
        type: String,
        required: [true, 'Device ID is required'],
        unique: true,
        trim: true,
        index: true
    },
    // deviceHardwareId stores the unique MAC Address or hardware token of the ESP32
    deviceHardwareId: {
        type: String,
        required: [true, 'Device Hardware ID is required'],
        unique: true,
        trim: true
    },
    deviceStatus: {
        type: String,
        required: [true, 'Device status is required'],
        enum: ['pending', 'active', 'inactive'], // Restricting to valid states
        default: 'pending'
    },
    registrationDate: {
        type: Date,
        default: Date.now // Maps to 'registrationDate (datetime)' from ER diagram
    },
    // adminId acts as a Foreign Key (FK) referencing the ADMIN table (Who verified it)
    adminId: {
        type: String,
        required: [true, 'Admin ID reference is required'],
        index: true
    },
    // userId acts as a Foreign Key (FK) referencing the USER table (Who owns it)
    userId: {
        type: String,
        default: null, // Can be null if the device is built but not yet assigned to a farmer
        index: true
    }
}, {
    versionKey: false
});

module.exports = mongoose.model('Device', DeviceSchema);