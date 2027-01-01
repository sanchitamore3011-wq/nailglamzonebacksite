
const mongoose = require('mongoose');

const designSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        enum: ['Classic', 'Glitter', 'French', 'Bridal', 'Trendy']
    },

    price: {
        type: Number,
        required: true,
        min: 0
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

    desc: {
        type: String,
        required: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('Design', designSchema);
