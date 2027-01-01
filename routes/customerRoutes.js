
const express = require('express');
const router = express.Router();

const {
    getCustomers,
    deleteCustomer
} = require('../controllers/customerController');

const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

// ADMIN - Get All Customers
router.get('/', protect, adminOnly, getCustomers);

// ADMIN - Delete Customer
router.delete('/:id', protect, adminOnly, deleteCustomer);

module.exports = router;
