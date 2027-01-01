
const User = require('../models/user');
const Appointment = require('../models/Appointment');
const mongoose = require('mongoose');

// ================= GET ALL CUSTOMERS =================

const getCustomers = async (req, res) => {
    try {

        // Get only normal users, never expose passwords
        const users = await User.find({
            role: 'user'
        })
            .select('name email createdAt')
            .lean();

        // Count bookings and get latest booking phone
        const bookingStats = await Appointment.aggregate([
            {
                $sort: {
                    createdAt: -1
                }
            },
            {
                $group: {
                    _id: '$user',
                    bookings: {
                        $sum: 1
                    },
                    phone: {
                        $first: '$phone'
                    }
                }
            }
        ]);

        const statsMap = new Map();

        bookingStats.forEach(stat => {
            statsMap.set(stat._id.toString(), stat);
        });

        const customers = users.map(user => {

            const stats = statsMap.get(user._id.toString());

            return {
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: stats?.phone || '-',
                bookings: stats?.bookings || 0,
                createdAt: user.createdAt
            };

        });

        res.status(200).json({
            success: true,
            totalCustomers: customers.length,
            customers
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ================= DELETE CUSTOMER =================

const deleteCustomer = async (req, res) => {
    try {

        const customerId = req.params.id;

        if (!mongoose.Types.ObjectId.isValid(customerId)) {
            return res.status(400).json({
                message: 'Invalid customer ID'
            });
        }

        const customer = await User.findOne({
            _id: customerId,
            role: 'user'
        });

        if (!customer) {
            return res.status(404).json({
                message: 'Customer not found'
            });
        }

        // Preserve appointment history
        const hasAppointments = await Appointment.exists({
            user: customerId
        });

        if (hasAppointments) {
            return res.status(409).json({
                message: 'Customer has appointment history. Delete or handle appointments before deleting this account.'
            });
        }

        await User.findByIdAndDelete(customerId);

        res.status(200).json({
            message: 'Customer deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {
    getCustomers,
    deleteCustomer
};
