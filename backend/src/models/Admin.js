const mongoose = require('mongoose');

/**
 * ADMIN Model - Maps 1:1 with the provided ER Diagram.
 * Stores system administrators who verify and assign IoT hardware devices.
 */
const AdminSchema = new mongoose.Schema({
    // adminId acts as the Primary Key (PK) mapping to Firebase UID
    adminId: {
        type: String,
        required: [true, 'Admin ID (Firebase UID) is required'],
        unique: true,
        trim: true,
        index: true
    },
    fullName: {
        type: String,
        required: [true, 'Admin full name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Admin email address is required'],
        unique: true,
        trim: true,
        lowercase: true
    },
    role: {
        type: String,
        required: [true, 'Admin role is required'],
        enum: ['super-admin', 'field-admin', 'moderator'], // Flexibility for your thesis scope
        default: 'field-admin'
    }
}, {
    versionKey: false
});

module.exports = mongoose.model('Admin', AdminSchema);