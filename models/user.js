const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['admin', 'customer'],
        default: 'customer'
    },
    resetOtp: {
        type: String,
        default: null
    },
    otpExpires: {
        type: Date,
        default: null
    }
});

const User = mongoose.model('users', userSchema);

module.exports = User;