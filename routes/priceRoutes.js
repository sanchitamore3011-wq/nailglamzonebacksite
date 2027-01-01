
const express = require('express');
const router = express.Router();

const {
    getPrices,
    addPrice,
    updatePrice,
    deletePrice
} = require('../controllers/priceController');

const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

// Everyone can view prices
router.get('/', getPrices);

// Only Admin can add prices
router.post('/', protect, adminOnly, addPrice);

// Only Admin can update prices
router.put('/:id', protect, adminOnly, updatePrice);

// Only Admin can delete prices
router.delete('/:id', protect, adminOnly, deletePrice);

module.exports = router;
