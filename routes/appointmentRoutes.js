
const express = require('express');
const router = express.Router();

const {
    createAppointment,
    getMyAppointments,
    getAllAppointments,
    updateAppointmentStatus,
    cancelMyAppointment,
    deleteAppointment
} = require('../controllers/appointmentController');

const {
    protect,
    adminOnly
} = require('../middleware/authMiddleware');

// USER - Create Booking
router.post('/', protect, createAppointment);

// USER - View Own Bookings
router.get('/my', protect, getMyAppointments);

// USER - Cancel Own Booking
router.put('/:id/cancel', protect, cancelMyAppointment);

// ADMIN - View All Bookings
router.get('/', protect, adminOnly, getAllAppointments);

// ADMIN - Update Booking Status
router.put('/:id/status', protect, adminOnly, updateAppointmentStatus);

// ADMIN - Delete Booking
router.delete('/:id', protect, adminOnly, deleteAppointment);

module.exports = router;
