
const Service = require('../models/Service');

// ================= GET ALL SERVICES =================

const getServices = async (req, res) => {
    try {
        const services = await Service.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            services
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= ADD SERVICE =================

const addService = async (req, res) => {
    try {
        const {
            name,
            description,
            price,
            duration,
            rating,
            img,
            isPopular
        } = req.body;

        if (!name || !description || price === undefined ||
            !duration || !img) {
            return res.status(400).json({
                message: 'Please fill all required service details'
            });
        }

        const newService = new Service({
            name,
            description,
            price,
            duration,
            rating,
            img,
            isPopular
        });

        await newService.save();

        res.status(201).json({
            message: 'Service added successfully',
            service: newService
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// ================= UPDATE SERVICE =================

const updateService = async (req, res) => {
    try {
        const updatedService = await Service.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedService) {
            return res.status(404).json({
                message: 'Service not found'
            });
        }

        res.status(200).json({
            message: 'Service updated successfully',
            service: updatedService
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


// ================= DELETE SERVICE =================

const deleteService = async (req, res) => {
    try {
        const deletedService = await Service.findByIdAndDelete(
            req.params.id
        );

        if (!deletedService) {
            return res.status(404).json({
                message: 'Service not found'
            });
        }

        res.status(200).json({
            message: 'Service deleted successfully'
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};


module.exports = {
    getServices,
    addService,
    updateService,
    deleteService
};
