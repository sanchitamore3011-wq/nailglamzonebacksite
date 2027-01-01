
const Feedback = require('../models/Feedback');

// ================= SUBMIT FEEDBACK =================

const createFeedback = async (req, res) => {
    try {
        const { name, rating, message } = req.body;

        if (!name || !message || rating === undefined) {
            return res.status(400).json({
                message: 'Please fill all feedback details'
            });
        }

        const validRating = Number(rating);

        if (
            !Number.isInteger(validRating) ||
            validRating < 1 ||
            validRating > 5
        ) {
            return res.status(400).json({
                message: 'Rating must be between 1 and 5'
            });
        }

        const feedback = new Feedback({
            user: req.user._id,
            name: name.trim(),
            rating: validRating,
            message: message.trim()
        });

        await feedback.save();

        res.status(201).json({
            message: 'Feedback submitted successfully',
            feedback
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= GET ALL FEEDBACK =================

const getFeedback = async (req, res) => {
    try {
        const feedbacks = await Feedback.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            feedbacks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= DELETE FEEDBACK (ADMIN) =================

const deleteFeedback = async (req, res) => {
    try {

        const deletedFeedback = await Feedback.findByIdAndDelete(
            req.params.id
        );

        if (!deletedFeedback) {
            return res.status(404).json({
                message: 'Feedback not found'
            });
        }

        res.status(200).json({
            message: 'Feedback deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    createFeedback,
    getFeedback,
    deleteFeedback
};
