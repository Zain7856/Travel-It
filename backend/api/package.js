const express = require('express');
const router = express.Router();

// Package data
const packages = [
    {
        id: 'economy',
        name: 'Economy Package',
        price: 899,
        currency: 'USD',
        duration: 'Flexible',
        features: [
            'Economy Class Flights',
            '3-Star Hotel Accommodation',
            'Airport to Hotel Transfer',
            'Currency Exchange - $6000',
            'Basic City Tours',
            'Travel Insurance',
            '24/7 Customer Support'
        ],
        inclusions: [
            'Round-trip economy flights',
            'Accommodation in 3-star hotels',
            'Daily breakfast',
            'Airport transfers',
            'Guided city tours',
            'Travel insurance coverage'
        ],
        exclusions: [
            'Lunch and dinner',
            'Personal expenses',
            'Visa fees',
            'Travel insurance upgrades'
        ],
        popular: false,
        badge: 'Budget Friendly'
    },
    {
        id: 'premium',
        name: 'Premium Package',
        price: 1299,
        currency: 'USD',
        duration: 'Flexible',
        features: [
            'First Class Flights',
            '4-Star Hotel Accommodation',
            'Sedan Car (Destination Only)',
            'Currency Exchange - $8000',
            'eSIM with 30GB Data',
            'Daily Breakfast Included',
            'Priority Check-in',
            'Lounge Access'
        ],
        inclusions: [
            'Round-trip first class flights',
            'Accommodation in 4-star hotels',
            'Daily breakfast and one dinner',
            'Private sedan car for local travel',
            'International eSIM with 30GB data',
            'Airport lounge access',
            'Priority check-in and boarding'
        ],
        exclusions: [
            'Personal expenses',
            'Visa fees',
            'Additional meals not specified',
            'Travel insurance upgrades'
        ],
        popular: true,
        badge: 'Most Popular'
    },
    {
        id: 'vip',
        name: 'VIP Package',
        price: 2299,
        currency: 'USD',
        duration: 'Flexible',
        features: [
            'VIP Suite & Private Jet',
            '5-Star Luxury Hotel',
            'SUV with Private Driver (All Destinations)',
            'Currency Exchange - $30,000-$50,000',
            '2 eSIMs with 50GB Each',
            'All Meals Included',
            '24/7 Personal Concierge',
            'Butler Service',
            'Spa Access',
            'Private Tours'
        ],
        inclusions: [
            'Private jet or first-class flights',
            'Accommodation in 5-star luxury suites',
            'All meals (breakfast, lunch, dinner)',
            'Private SUV with personal driver',
            '2 eSIMs with 50GB data each',
            '24/7 personal concierge service',
            'Butler service',
            'Spa and wellness access',
            'Private guided tours',
            'VIP lounge access'
        ],
        exclusions: [
            'Personal shopping expenses',
            'Visa fees',
            'Alcoholic beverages (unless specified)',
            'Travel insurance upgrades'
        ],
        popular: false,
        badge: 'Luxury Experience'
    }
];

// Get all packages
router.get('/', (req, res) => {
    try {
        res.json({ packages });
    } catch (error) {
        console.error('Get packages error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get package by ID
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const package = packages.find(p => p.id === id);
        
        if (!package) {
            return res.status(404).json({ error: 'Package not found' });
        }
        
        res.json({ package });
    } catch (error) {
        console.error('Get package error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Compare packages
router.post('/compare', (req, res) => {
    try {
        const { packageIds } = req.body;
        
        if (!Array.isArray(packageIds) || packageIds.length === 0) {
            return res.status(400).json({ error: 'Package IDs are required' });
        }
        
        if (packageIds.length > 3) {
            return res.status(400).json({ error: 'Can compare maximum 3 packages' });
        }
        
        const selectedPackages = packages.filter(p => packageIds.includes(p.id));
        
        if (selectedPackages.length === 0) {
            return res.status(404).json({ error: 'No valid packages found' });
        }
        
        res.json({ packages: selectedPackages });
    } catch (error) {
        console.error('Compare packages error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
