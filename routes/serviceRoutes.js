
const express = require('express');
const router = express.Router();

const {
    getServices,
    addService,
    updateService,
    deleteService
} = require('../controllers/serviceController');

const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

// Everyone can view services
router.get('/', getServices);

// Only Admin can add services
router.post('/', protect, adminOnly, addService);

// Only Admin can update services
router.put('/:id', protect, adminOnly, updateService);

// Only Admin can delete services
router.delete('/:id', protect, adminOnly, deleteService);

module.exports = router;
