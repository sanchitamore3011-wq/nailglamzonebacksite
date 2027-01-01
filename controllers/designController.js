
const Design = require('../models/Design');

// ================= GET ALL DESIGNS =================

const getDesigns = async (req, res) => {
    try {
        const designs = await Design.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            designs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= ADD DESIGN =================

const addDesign = async (req, res) => {
    try {
        const { name, category, price, rating, img, desc } = req.body;

        const newDesign = new Design({
            name,
            category,
            price,
            rating,
            img,
            desc
        });

        await newDesign.save();

        res.status(201).json({
            message: 'Design added successfully',
            design: newDesign
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// ================= UPDATE DESIGN =================

const updateDesign = async (req, res) => {
    try {
        const updatedDesign = await Design.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedDesign) {
            return res.status(404).json({
                message: 'Design not found'
            });
        }

        res.status(200).json({
            message: 'Design updated successfully',
            design: updatedDesign
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// ================= DELETE DESIGN =================

const deleteDesign = async (req, res) => {
    try {
        const deletedDesign = await Design.findByIdAndDelete(
            req.params.id
        );

        if (!deletedDesign) {
            return res.status(404).json({
                message: 'Design not found'
            });
        }

        res.status(200).json({
            message: 'Design deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    getDesigns,
    addDesign,
    updateDesign,
    deleteDesign
};
