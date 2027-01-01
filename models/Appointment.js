
const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    design: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Design',
        required: true
    },

    designName: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    phone: {
        type: String,
        required: true,
        trim: true
    },
    
    note: {
        type: String,
        default: '',
        trim: true
    },

    date: {
        type: String,
        required: true
    },

    time: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: [
            'Pending',
            'Confirmed',
            'Rejected',
            'Cancelled',
            'Completed'
        ],
        default: 'Pending'
    }

}, {
    timestamps: true
});

module.exports = mongoose.model(
    'Appointment',
    appointmentSchema
);
