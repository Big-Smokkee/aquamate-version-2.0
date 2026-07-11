const mongoose = require('mongoose');

/**
 * DECISIONSUPPORTSYSTEM Model - Maps 1:1 with the provided ER Diagram.
 * Stores actionable recommendations and priorities generated based on AI/ML predictions.
 */
const DecisionSupportSchema = new mongoose.Schema({
    // decisionId acts as the Primary Key (PK) for the DSS record
    decisionId: {
        type: String,
        required: [true, 'Decision ID is required'],
        unique: true,
        trim: true,
        index: true
    },
    // recommendation stores the actual text advice for the Tilapia farmer
    recommendation: {
        type: String,
        required: [true, 'Recommendation text is required'],
        trim: true
    },
    // priorityLevel classifies urgency (e.g., 'Low', 'Medium', 'High')
    priorityLevel: {
        type: String,
        required: [true, 'Priority level is required'],
        enum: ['low', 'medium', 'high'],
        default: 'low'
    },
    generatedTime: {
        type: Date,
        default: Date.now, // Maps to 'generatedTime (datetime)' from ER diagram
        index: true
    },
    // predictionId acts as a Foreign Key (FK) referencing the PREDICTION table
    predictionId: {
        type: String,
        required: [true, 'Prediction ID reference is required'],
        index: true
    }
}, {
    versionKey: false
});

module.exports = mongoose.model('DecisionSupport', DecisionSupportSchema);