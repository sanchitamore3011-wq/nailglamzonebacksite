
const express = require('express');
const router = express.Router();

const {
    getDesigns,
    addDesign,
    updateDesign,
    deleteDesign
} = require('../controllers/designController');

const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

// Anyone can view designs
router.get('/', getDesigns);

// Only Admin can add designs
router.post('/', protect, adminOnly, addDesign);

// Only Admin can update designs
router.put('/:id', protect, adminOnly, updateDesign);

// Only Admin can delete designs
router.delete('/:id', protect, adminOnly, deleteDesign);

module.exports = router;
