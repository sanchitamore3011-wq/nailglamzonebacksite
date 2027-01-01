
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");

const app = express();

dotenv.config();

// Middleware
app.use(cors({
    origin: "http://localhost:4200"
}));

app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch(err => {
        console.log("MongoDB Connection Error:", err.message);
    });

// Auth Routes
app.use('/api/auth', require('./routes/authRoutes'));

// Design Routes
app.use('/api/designs', require('./routes/designRoutes'));

// Appointment Routes
app.use('/api/appointments', require('./routes/appointmentRoutes'));

// Feedback Routes
app.use('/api/feedback', require('./routes/feedbackRoutes'));

// Service Routes
app.use('/api/services', require('./routes/serviceRoutes'));

// Price Routes
app.use('/api/prices', require('./routes/priceRoutes'));

// Customer Routes
app.use('/api/customers', require('./routes/customerRoutes'));

// Home Route
app.get('/', (req, res) => {
    res.send('The Nail Glam Zone backend is running.');
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
