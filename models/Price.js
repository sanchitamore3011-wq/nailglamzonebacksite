
const mongoose = require('mongoose');

const priceSchema = new mongoose.Schema({

    item: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        enum: [
            'Extensions',
            'Nail Art',
            'Nail Care',
            'Combos',
            'Add-ons'
        ]
    },

    description: {
        type: String,
        default: ''
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    compareAtPrice: {
        type: Number,
        default: null
    },

    duration: {
        type: String,
        default: ''
    },

    offerText: {
        type: String,
        default: ''
    },

    isBestValue: {
        type: Boolean,
        default: false
    },

    whatsappMessage: {
        type: String,
        default: ''
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Price', priceSchema);
