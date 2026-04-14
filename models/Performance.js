const mongoose = require('mongoose');

const PerformanceSchema = new mongoose.Schema({
    player: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Player',
        required: true
    },
    date: {
        type: Date,
        default: Date.now
    },
    matchType: {
        type: String,
        enum: ['Official Match', 'Friendly Match', 'Training'],
        default: 'Official Match'
    },
    opponent: {
        type: String
    },
    minutesPlayed: {
        type: Number,
        required: true
    },
    goals: {
        type: Number,
        default: 0
    },
    assists: {
        type: Number,
        default: 0
    },
    rating: {
        type: Number,
        min: 0,
        max: 10
    },
    physicalLoad: {
        type: Number,
        min: 0,
        max: 100
    }
}, { timestamps: true });

module.exports = mongoose.model('Performance', PerformanceSchema);
