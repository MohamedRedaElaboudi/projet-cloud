const mongoose = require('mongoose');

const PlayerSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
    position: {
        type: String,
        required: true
    },
    team: {
        type: String,
        required: true
    },
    birthDate: {
        type: Date
    },
    avatarUrl: {
        type: String
    },
    nationality: {
        type: String,
        default: 'Unknown'
    },
    scoutingNotes: {
        type: String,
        default: ''
    },
    performanceThreshold: {
        type: Number,
        default: 7.0
    },
    healthStatus: {
        type: String,
        enum: ['Fit', 'Injured', 'Recovering'],
        default: 'Fit'
    }
}, { timestamps: true });

module.exports = mongoose.model('Player', PlayerSchema);
