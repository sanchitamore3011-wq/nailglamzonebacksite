
require('dotenv').config({
    path: require('path').join(__dirname, '.env')
});

const mongoose = require('mongoose');
const Price = require('./models/Price');

const prices = [

    // EXTENSIONS
    {
        item: 'Gel Extension',
        category: 'Extensions',
        description: 'Natural look, light weight, glossy finish',
        price: 899,
        duration: '1.5 hr',
        whatsappMessage: 'Hi, I want to book Gel Extension'
    },
    {
        item: 'Acrylic Extension',
        category: 'Extensions',
        description: 'Strong, long and glamorous',
        price: 999,
        duration: '1.5 hr',
        isBestValue: true,
        whatsappMessage: 'Hi, I want to book Acrylic Extension'
    },
    {
        item: 'Soft Gel Tips',
        category: 'Extensions',
        description: 'Soft, flexible and comfortable',
        price: 799,
        duration: '1 hr',
        whatsappMessage: 'Hi, I want to book Soft Gel Tips'
    },

    // NAIL ART
    {
        item: 'Simple / Minimal Art',
        category: 'Nail Art',
        description: 'Cute minimal designs',
        price: 299,
        duration: '45 min'
    },
    {
        item: 'French / Chrome / Cat-eye',
        category: 'Nail Art',
        description: 'Classic and trendy shine',
        price: 499,
        duration: '1 hr'
    },
    {
        item: '3D Art / Charm Art',
        category: 'Nail Art',
        description: 'Flowers, butterflies, teddy and charms',
        price: 1199,
        duration: '2 hr'
    },
    {
        item: 'Bridal Special',
        category: 'Nail Art',
        description: 'Pearls, diamonds and glitter',
        price: 1499,
        duration: '2 hr',
        isBestValue: true
    },

    // NAIL CARE
    {
        item: 'Manicure + Nail Spa',
        category: 'Nail Care',
        description: 'Cleaning, shaping, massage and care',
        price: 399,
        duration: '40 min'
    },
    {
        item: 'Nail Removal',
        category: 'Nail Care',
        description: 'Safe and painless removal',
        price: 199,
        duration: '30 min'
    },
    {
        item: 'Nail Repair (1 Nail)',
        category: 'Nail Care',
        description: 'Fix broken nail',
        price: 99,
        duration: '15 min'
    },

    // COMBOS
    {
        item: 'Bridal Combo Offer',
        category: 'Combos',
        description: 'Bridal Nails + Manicure + Removal FREE',
        price: 1799,
        compareAtPrice: 2100,
        duration: '2.5 hr',
        offerText: 'Special Combo Offer'
    },

    // ADD-ONS
    {
        item: 'Extra Stone / Charm',
        category: 'Add-ons',
        description: 'Extra stone or charm decoration',
        price: 99
    },
    {
        item: 'Chrome Effect',
        category: 'Add-ons',
        description: 'Chrome nail finish',
        price: 149
    },
    {
        item: 'Matte Finish',
        category: 'Add-ons',
        description: 'Matte nail finish',
        price: 99
    },
    {
        item: 'Cat-eye Effect',
        category: 'Add-ons',
        description: 'Cat-eye nail effect',
        price: 149
    }

];

async function seedPrices() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        for (const price of prices) {

            const existing = await Price.findOne({
                item: price.item,
                category: price.category
            });

            if (!existing) {
                await Price.create(price);
                console.log('Added:', price.item);
            } else {
                console.log('Already exists:', price.item);
            }
        }

        console.log('All Price List items checked successfully!');

    } catch (error) {
        console.log('Price Seed Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedPrices();
