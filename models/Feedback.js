
const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },

    message: {
        type: String,
        required: true,
        trim: true,
        maxlength: 1000
    },

    date: {
        type: String,
        default: () => new Date().toLocaleDateString('en-IN')
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Feedback', feedbackSchema);
