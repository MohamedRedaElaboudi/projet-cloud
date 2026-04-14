const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['coach', 'scout', 'player'],
        default: 'scout'
    },
    playerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Player'
    }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
