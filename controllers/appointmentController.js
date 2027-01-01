
const Appointment = require('../models/Appointment');
const Design = require('../models/Design');
const mongoose = require('mongoose');

// ================= CREATE APPOINTMENT =================

const createAppointment = async (req, res) => {
    try {
        const {
            designId,
            name,
            phone,
            date,
            time,
            note
        } = req.body;

        if (!designId || !name || !phone || !date || !time) {
            return res.status(400).json({
                message: 'Please fill all booking details'
            });
        }

        if (!mongoose.Types.ObjectId.isValid(designId)) {
            return res.status(400).json({
                message: 'Invalid design ID'
            });
        }

        const design = await Design.findById(designId);

        if (!design) {
            return res.status(404).json({
                message: 'Design not found'
            });
        }

        const appointment = new Appointment({
            user: req.user._id,
            design: design._id,
            designName: design.name,
            price: design.price,
            name: name.trim(),
            phone: phone.trim(),
            date,
            time,
            note: note?.trim() || '',
            status: 'Pending'
        });

        await appointment.save();

        res.status(201).json({
            message: 'Appointment booked successfully',
            appointment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= GET USER APPOINTMENTS =================

const getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({
            user: req.user._id
        })
            .populate('design', 'name category img')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            appointments
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= GET ALL APPOINTMENTS (ADMIN) =================

const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate('user', 'name email')
            .populate('design', 'name category img')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            appointments
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= UPDATE APPOINTMENT STATUS (ADMIN) =================

const updateAppointmentStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatus = [
            'Pending',
            'Confirmed',
            'Rejected',
            'Cancelled',
            'Completed'
        ];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                message: 'Invalid appointment status'
            });
        }

        const appointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            { status },
            {
                new: true,
                runValidators: true
            }
        );

        if (!appointment) {
            return res.status(404).json({
                message: 'Appointment not found'
            });
        }

        res.status(200).json({
            message: 'Appointment status updated successfully',
            appointment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= CANCEL MY APPOINTMENT =================

const cancelMyAppointment = async (req, res) => {
    try {
        const appointmentId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(appointmentId)) {
            return res.status(400).json({
                message: 'Invalid appointment ID'
            });
        }

        // Find only the logged-in user's appointment
        const appointment = await Appointment.findOne({
            _id: appointmentId,
            user: req.user._id
        });

        if (!appointment) {
            return res.status(404).json({
                message: 'Appointment not found'
            });
        }

        if (!['Pending', 'Confirmed'].includes(appointment.status)) {
            return res.status(400).json({
                message: 'This appointment cannot be cancelled'
            });
        }

        appointment.status = 'Cancelled';

        await appointment.save();

        res.status(200).json({
            message: 'Appointment cancelled successfully',
            appointment
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= DELETE APPOINTMENT (ADMIN) =================

const deleteAppointment = async (req, res) => {
    try {
        const appointmentId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(appointmentId)) {
            return res.status(400).json({
                message: 'Invalid appointment ID'
            });
        }

        const deletedAppointment =
            await Appointment.findByIdAndDelete(appointmentId);

        if (!deletedAppointment) {
            return res.status(404).json({
                message: 'Appointment not found'
            });
        }

        res.status(200).json({
            message: 'Appointment deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createAppointment,
    getMyAppointments,
    getAllAppointments,
    updateAppointmentStatus,
    cancelMyAppointment,
    deleteAppointment
};