const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ===============================================================
// REGISTER USER
// ===============================================================

const register = async (req, res) => {
    try {
        // Get data from request body
        const { name, email, password, role } = req.body;

        // -------------------------------------------------------
        // 1. Validate input
        // -------------------------------------------------------

        if (!name || !email || !password) {
            return res.status(400).json({
                success:false,
                message:"Name, email and password are required"
           });
        }

        // --------------------------------------------------------
        // 2. Check password length
        // --------------------------------------------------------

        if(password.length < 6){
            return res.status(400).json({
                success: false,
                message:"Password must contain at least 6 characters"
            });
        }

        // ---------------------------------------------------------
        // 3. Check whether user already exists
        // ---------------------------------------------------------

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                success:false,
                message:"User with this email already exists"
            });
        }

        // ---------------------------------------------------------
        // 4. Hash password
        // ---------------------------------------------------------

        const hashedPassword = await bcrypt.hash(password, 10);

        // ---------------------------------------------------------
        // 5. Create User
        // ---------------------------------------------------------

        const user = await User.create({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,

            // For a real application, don't blindly trust a 
            // role supplied by a public
        })
    }
}