
require('dotenv').config();

const mongoose = require('mongoose');
const Design = require('./models/Design');

const designs = [
    {
        name: 'Pink Glam',
        category: 'Glitter',
        price: 499,
        rating: 4.9,
        img: '/b1.jpg',
        desc: 'Glossy pink with rhinestone work'
    },
    {
        name: 'Classic French',
        category: 'French',
        price: 399,
        rating: 4.8,
        img: '/b2.jpg',
        desc: 'White tip with nude base'
    },
    {
        name: 'Tortoiseshell Black',
        category: 'Trendy',
        price: 599,
        rating: 5.0,
        img: '/b3.jpg',
        desc: 'Black + Tortoiseshell trending look'
    },
    {
        name: 'Bridal Elegance',
        category: 'Bridal',
        price: 999,
        rating: 4.9,
        img: '/b4.jpg',
        desc: 'Pearl & lace bridal design'
    },
    {
        name: 'Red Classic',
        category: 'Classic',
        price: 349,
        rating: 4.7,
        img: '/b5.jpg',
        desc: 'Evergreen red polish'
    },
    {
        name: 'Rose Gold Glitter',
        category: 'Glitter',
        price: 549,
        rating: 4.8,
        img: '/b6.jpg',
        desc: 'Rose gold sparkle shine'
    },
    {
        name: 'Floral Art',
        category: 'Classic',
        price: 449,
        rating: 4.6,
        img: '/b7.jpg',
        desc: 'Hand painted flowers'
    },
    {
        name: 'Ombre Pink',
        category: 'Trendy',
        price: 499,
        rating: 4.9,
        img: '/b8.jpg',
        desc: 'Pink ombre fade look'
    }
];

async function seedDesigns() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        for (const design of designs) {
            const existing = await Design.findOne({
                name: design.name
            });

            if (!existing) {
                await Design.create(design);
                console.log('Added:', design.name);
            } else {
                console.log('Already exists:', design.name);
            }
        }

        console.log('All initial designs checked successfully!');

    } catch (error) {
        console.log('Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedDesigns();
