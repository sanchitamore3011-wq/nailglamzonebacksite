
const express = require('express');
const router = express.Router();

const {
    createFeedback,
    getFeedback,
    deleteFeedback
} = require('../controllers/feedbackController');

const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

// USER - Submit Feedback
router.post('/', protect, createFeedback);

// Everyone can view feedback
router.get('/', getFeedback);

// ADMIN - Delete Feedback
router.delete('/:id', protect, adminOnly, deleteFeedback);

module.exports = router;
