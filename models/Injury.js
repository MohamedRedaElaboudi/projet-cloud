const mongoose = require('mongoose');

const InjurySchema = new mongoose.Schema({
    player: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Player',
        required: true
    },
    injuryType: {
        type: String,
        required: true
    },
    dateOccurred: {
        type: Date,
        default: Date.now
    },
    estimatedReturnDate: {
        type: Date
    },
    notes: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('Injury', InjurySchema);
