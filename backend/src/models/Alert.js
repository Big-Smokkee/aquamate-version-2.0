const mongoose = require('mongoose');

/**
 * ALERT Model - Maps 1:1 with the provided ER Diagram.
 * Stores critical notification logs triggered by DSS to notify farmers in real-time.
 */
const AlertSchema = new mongoose.Schema({
    // alertId acts as the Primary Key (PK) for the notification record
    alertId: {
        type: String,
        required: [true, 'Alert ID is required'],
        unique: true,
        trim: true,
        index: true
    },
    // alertType can be 'Critical', 'Warning', or 'Info'
    alertType: {
        type: String,
        required: [true, 'Alert type is required'],
        trim: true
    },
    alertMessage: {
        type: String,
        required: [true, 'Alert message content is required'],
        trim: true
    },
    // alertStatus tracks whether the farmer has seen it ('Unread', 'Read')
    alertStatus: {
        type: String,
        required: [true, 'Alert status is required'],
        enum: ['unread', 'read'],
        default: 'unread'
    },
    alertTime: {
        type: Date,
        default: Date.now, // Maps to 'alertTime (datetime)' from ER diagram
        index: true
    },
    // decisionId acts as a Foreign Key (FK) referencing the DECISIONSUPPORTSYSTEM table
    decisionId: {
        type: String,
        required: [true, 'Decision ID reference is required'],
        index: true
    },
    // userId acts as a Foreign Key (FK) referencing the USER table (Whom to notify)
    userId: {
        type: String,
        required: [true, 'User ID reference is required'],
        index: true
    }
}, {
    versionKey: false
});

module.exports = mongoose.model('Alert', AlertSchema);