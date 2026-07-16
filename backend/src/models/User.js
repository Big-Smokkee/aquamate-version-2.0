const mongoose = require('mongoose');

/**
 * USER Model - Maps 1:1 with the provided ER Diagram.
 * Stores farmer profiles and links them to their registered IoT devices.
 */
const UserSchema = new mongoose.Schema({
    // firebaseUid links MongoDB with Firebase Authentication
    firebaseUid: {
        type: String,
        required: [true, 'Firebase UID is required'],
        unique: true,
        trim: true,
        index: true
    },
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email address is required'],
        unique: true,
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        trim: true,
        default: ""
    },
    location: {
        type: String,
        trim: true,
        default: ""
    },
    pondName: {
        type: String,
        trim: true,
        default: "My Tilapia Pond" // Default placeholder for the farmer's pond
    },
    // deviceId acts as a Foreign Key (FK) referencing the DEVICE table
    deviceId: {
        type: String,
        trim: true,
        default: null,
        index: true // Indexed for fast filtering of users based on device assignment
    },
    // deviceStatus tracks whether the admin has approved this user's device
    deviceStatus: {
        type: String,
        enum: ['pending', 'active', 'blocked'],
        default: 'pending',
        index: true
    },
    createdAt: {
        type: Date,
        default: Date.now // Maps to 'createdAt (datetime)' from ER diagram
    }
}, {
    versionKey: false
});

module.exports = mongoose.model('User', UserSchema);