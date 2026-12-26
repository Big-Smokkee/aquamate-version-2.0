const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema({
    alertId: { type: String, required: true, unique: true, index: true },
    alertType: { type: String, required: true }, // 'Critical', 'Warning', 'Info'
    alertMessage: { type: String, required: true },
    alertStatus: {
        type: String,
        enum: ['active', 'unread', 'resolved-manual', 'resolved-auto'],
        default: 'active'
    },
    alertTime: { type: Date, default: Date.now, index: true },
    decisionId: { type: String, required: true },
    userId: { type: String, required: true, index: true },
    deviceId: { type: String, index: true }
}, { versionKey: false });

module.exports = mongoose.model('Alert', AlertSchema);