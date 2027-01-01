
const Price = require('../models/Price');

// ================= GET ALL PRICES =================

const getPrices = async (req, res) => {
    try {
        const prices = await Price.find().sort({
            category: 1,
            createdAt: 1
        });

        res.status(200).json({
            success: true,
            prices
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= ADD PRICE =================

const addPrice = async (req, res) => {
    try {
        const {
            item,
            category,
            description,
            price,
            compareAtPrice,
            duration,
            offerText,
            isBestValue,
            whatsappMessage
        } = req.body;

        if (!item || !category || price === undefined) {
            return res.status(400).json({
                message: 'Item, category and price are required'
            });
        }

        const newPrice = new Price({
            item,
            category,
            description,
            price,
            compareAtPrice,
            duration,
            offerText,
            isBestValue,
            whatsappMessage
        });

        await newPrice.save();

        res.status(201).json({
            message: 'Price added successfully',
            price: newPrice
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// ================= UPDATE PRICE =================

const updatePrice = async (req, res) => {
    try {
        const updatedPrice = await Price.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedPrice) {
            return res.status(404).json({
                message: 'Price not found'
            });
        }

        res.status(200).json({
            message: 'Price updated successfully',
            price: updatedPrice
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// ================= DELETE PRICE =================

const deletePrice = async (req, res) => {
    try {
        const deletedPrice = await Price.findByIdAndDelete(
            req.params.id
        );

        if (!deletedPrice) {
            return res.status(404).json({
                message: 'Price not found'
            });
        }

        res.status(200).json({
            message: 'Price deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    getPrices,
    addPrice,
    updatePrice,
    deletePrice
};
