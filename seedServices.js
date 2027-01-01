
require('dotenv').config({
    path: require('path').join(__dirname, '.env')
});

const mongoose = require('mongoose');
const Service = require('./models/Service');

const services = [
    {
        name: 'Simple Nail Art',
        description: 'Soft, cute & minimal designs for everyday elegance. Perfect for college, office & daily wear.',
        price: 299,
        duration: '45 min',
        rating: 4.9,
        img: '/simple2.jpg',
        isPopular: false
    },
    {
        name: 'French Nail Art',
        description: 'Timeless classic & colourful French tips for a clean, classy and elegant look.',
        price: 499,
        duration: '1 hr',
        rating: 4.9,
        img: '/french1.jpg',
        isPopular: false
    },
    {
        name: 'Acrylic Extension',
        description: 'Long, strong & glamorous extensions with a flawless salon finish that lasts for weeks.',
        price: 899,
        duration: '1.5 hr',
        rating: 5.0,
        img: '/nail3.jpg',
        isPopular: false
    },
    {
        name: '3D Nail Art',
        description: 'Luxury 3D flowers, butterflies, teddies & charms for a bold, eye-catching statement look.',
        price: 1199,
        duration: '2 hr',
        rating: 5.0,
        img: '/art2.jpg',
        isPopular: false
    },
    {
        name: 'Bridal Special',
        description: 'Royal bridal nails with pearls, diamonds & glitter. Made to match your wedding look perfectly.',
        price: 1499,
        duration: '2 hr',
        rating: 5.0,
        img: '/bridal3.jpg',
        isPopular: true
    },
    {
        name: 'Nail Spa + Manicure',
        description: 'Deep cleaning, shaping, cuticle care & relaxing massage for healthy, beautiful nails.',
        price: 399,
        duration: '40 min',
        rating: 4.8,
        img: '/spa.jpg',
        isPopular: false
    }
];

async function seedServices() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        for (const service of services) {
            const existing = await Service.findOne({
                name: service.name
            });

            if (!existing) {
                await Service.create(service);
                console.log('Added:', service.name);
            } else {
                console.log('Already exists:', service.name);
            }
        }

        console.log('All services checked successfully!');

    } catch (error) {
        console.log('Service Seed Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedServices();
