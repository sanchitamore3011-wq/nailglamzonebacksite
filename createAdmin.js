
require('dotenv').config({
    path: require('path').join(__dirname, '.env')
});

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user');

async function createAdmin() {
    try {
        const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error('Admin environment variables are missing');
        }

        if (ADMIN_PASSWORD.length < 12) {
            throw new Error('Use an admin password of at least 12 characters');
        }

        await mongoose.connect(process.env.MONGO_URI);

        const email = ADMIN_EMAIL.toLowerCase().trim();

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            if (existingUser.role === 'admin') {
                console.log('Admin account already exists!');
            } else {
                console.log('This email is already registered as a normal user. Choose a different ADMIN_EMAIL.');
            }
            return;
        }

        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

        await User.create({
            name: ADMIN_NAME,
            email,
            password: hashedPassword,
            role: 'admin'
        });

        console.log('Admin account created successfully!');

    } catch (error) {
        console.log('Admin Creation Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
