
const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true,
        trim: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    duration: {
        type: String,
        required: true
    },

    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },

    img: {
        type: String,
        required: true
    },

    isPopular: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
