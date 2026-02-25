const express = require('express');
const router = express.Router();

// Destination data
const destinations = [
    {
        id: 'paris',
        name: 'Paris, France',
        country: 'France',
        continent: 'Europe',
        description: 'The City of Light awaits with iconic landmarks, world-class cuisine, and romantic atmosphere. Experience the Eiffel Tower, Louvre Museum, and charming cafes along the Seine.',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop&auto=format',
        gallery: [
            'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1511732445782-a9273d638a24?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1549144511-096e3e912714?w=600&h=400&fit=crop&auto=format'
        ],
        price: 1499,
        currency: 'USD',
        duration: '7 days',
        bestTimeToVisit: 'April to June, September to October',
        weather: 'Temperate oceanic climate',
        language: 'French',
        currencyLocal: 'Euro (EUR)',
        timezone: 'CET (UTC+1)',
        visaRequired: true,
        popularAttractions: [
            'Eiffel Tower',
            'Louvre Museum',
            'Notre-Dame Cathedral',
            'Arc de Triomphe',
            'Champs-Élysées',
            'Montmartre',
            'Versailles Palace'
        ],
        activities: [
            'City tours',
            'Museum visits',
            'River Seine cruise',
            'Wine tasting',
            'Shopping',
            'Fine dining',
            'Photography tours'
        ],
        packagePrices: {
            economy: 1499,
            premium: 1999,
            vip: 3499
        },
        badge: 'Popular',
        rating: 4.8,
        reviews: 2847,
        featured: true
    },
    {
        id: 'dubai',
        name: 'Dubai, UAE',
        country: 'United Arab Emirates',
        continent: 'Asia',
        description: 'Experience the ultimate luxury in this futuristic desert oasis. From the world\'s tallest building to traditional souks, Dubai offers a unique blend of modern innovation and Arabian culture.',
        image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&h=400&fit=crop&auto=format',
        gallery: [
            'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1552828077-eb0cdd40a53e?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1512459478458-78ee9130c552?w=600&h=400&fit=crop&auto=format'
        ],
        price: 1699,
        currency: 'USD',
        duration: '5 days',
        bestTimeToVisit: 'November to March',
        weather: 'Hot desert climate',
        language: 'Arabic, English',
        currencyLocal: 'UAE Dirham (AED)',
        timezone: 'GST (UTC+4)',
        visaRequired: true,
        popularAttractions: [
            'Burj Khalifa',
            'Dubai Mall',
            'Palm Jumeirah',
            'Dubai Marina',
            'Gold Souk',
            'Dubai Fountain',
            'Desert Safari'
        ],
        activities: [
            'Desert safari',
            'Shopping tours',
            'Dhow cruise',
            'Skydiving',
            'Indoor skiing',
            'Beach activities',
            'Fine dining'
        ],
        packagePrices: {
            economy: 1699,
            premium: 2299,
            vip: 3999
        },
        badge: 'Luxury',
        rating: 4.7,
        reviews: 1923,
        featured: true
    },
    {
        id: 'santorini',
        name: 'Santorini, Greece',
        country: 'Greece',
        continent: 'Europe',
        description: 'Whitewashed buildings, blue-domed churches, and spectacular sunsets make this Greek island magical. Experience volcanic beaches, ancient ruins, and world-class wineries.',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&h=400&fit=crop&auto=format',
        gallery: [
            'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1613376921812-b307e84b4c2e?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1533105049782-75e89677f027?w=600&h=400&fit=crop&auto=format'
        ],
        price: 1399,
        currency: 'USD',
        duration: '5 days',
        bestTimeToVisit: 'April to October',
        weather: 'Mediterranean climate',
        language: 'Greek, English',
        currencyLocal: 'Euro (EUR)',
        timezone: 'EET (UTC+2)',
        visaRequired: false,
        popularAttractions: [
            'Oia Sunset',
            'Red Beach',
            'Akrotiri Archaeological Site',
            'Fira Town',
            'Wine Tours',
            'Caldera Views',
            'Black Sand Beaches'
        ],
        activities: [
            'Sunset viewing',
            'Wine tasting',
            'Beach hopping',
            'Sailing trips',
            'Photography tours',
            'Archaeological tours',
            'Hiking trails'
        ],
        packagePrices: {
            economy: 1399,
            premium: 1899,
            vip: 3299
        },
        badge: 'Romantic',
        rating: 4.9,
        reviews: 1567,
        featured: true
    },
    {
        id: 'rome',
        name: 'Rome, Italy',
        country: 'Italy',
        continent: 'Europe',
        description: 'Ancient history meets vibrant culture in the Eternal City. Walk through centuries of history, from the Colosseum to Vatican City, while enjoying authentic Italian cuisine.',
        image: 'https://images.unsplash.com/photo-1552832230-c0167e585b24?w=600&h=400&fit=crop&auto=format',
        gallery: [
            'https://images.unsplash.com/photo-1552832230-c0167e585b24?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1515522630969-0181d4b5c9e2?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1529151170957-2b2e1a6239a6?w=600&h=400&fit=crop&auto=format'
        ],
        price: 1299,
        currency: 'USD',
        duration: '6 days',
        bestTimeToVisit: 'April to June, September to October',
        weather: 'Mediterranean climate',
        language: 'Italian, English',
        currencyLocal: 'Euro (EUR)',
        timezone: 'CET (UTC+1)',
        visaRequired: false,
        popularAttractions: [
            'Colosseum',
            'Vatican City',
            'Trevi Fountain',
            'Roman Forum',
            'Pantheon',
            'Sistine Chapel',
            'Spanish Steps'
        ],
        activities: [
            'Historical tours',
            'Vatican tours',
            'Food tours',
            'Photography',
            'Shopping',
            'Museum visits',
            'Walking tours'
        ],
        packagePrices: {
            economy: 1299,
            premium: 1799,
            vip: 3099
        },
        badge: 'Historic',
        rating: 4.6,
        reviews: 2134,
        featured: false
    },
    {
        id: 'bali',
        name: 'Bali, Indonesia',
        country: 'Indonesia',
        continent: 'Asia',
        description: 'Tropical paradise with stunning beaches, rich cultural heritage, and spiritual temples. Experience ancient traditions, world-class surfing, and luxurious spa treatments.',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop&auto=format',
        gallery: [
            'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1518548410770-9788bcf2c30a?w=600&h=400&fit=crop&auto=format'
        ],
        price: 999,
        currency: 'USD',
        duration: '8 days',
        bestTimeToVisit: 'April to October',
        weather: 'Tropical climate',
        language: 'Indonesian, English',
        currencyLocal: 'Indonesian Rupiah (IDR)',
        timezone: 'WITA (UTC+8)',
        visaRequired: true,
        popularAttractions: [
            'Tanah Lot Temple',
            'Ubud Rice Terraces',
            'Seminyak Beach',
            'Mount Batur',
            'Uluwatu Temple',
            'Tegallalang Rice Terrace',
            'Sacred Monkey Forest'
        ],
        activities: [
            'Temple tours',
            'Surfing lessons',
            'Yoga retreats',
            'Spa treatments',
            'Rice terrace tours',
            'Beach activities',
            'Traditional dance shows'
        ],
        packagePrices: {
            economy: 999,
            premium: 1499,
            vip: 2799
        },
        badge: 'Tropical',
        rating: 4.7,
        reviews: 1876,
        featured: false
    },
    {
        id: 'newyork',
        name: 'New York City, USA',
        country: 'United States',
        continent: 'North America',
        description: 'The city that never sleeps offers endless entertainment, world-class museums, and iconic landmarks. Experience Broadway shows, Central Park, and diverse neighborhoods.',
        image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e665?w=600&h=400&fit=crop&auto=format',
        gallery: [
            'https://images.unsplash.com/photo-1496442226666-8d4d0e62e665?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1518391846027-5188f5bf93ee?w=600&h=400&fit=crop&auto=format',
            'https://images.unsplash.com/photo-1541336536189-5dd87119c1c9?w=600&h=400&fit=crop&auto=format'
        ],
        price: 1199,
        currency: 'USD',
        duration: '4 days',
        bestTimeToVisit: 'April to June, September to November',
        weather: 'Humid continental climate',
        language: 'English',
        currencyLocal: 'US Dollar (USD)',
        timezone: 'EST (UTC-5)',
        visaRequired: true,
        popularAttractions: [
            'Statue of Liberty',
            'Empire State Building',
            'Central Park',
            'Times Square',
            'Broadway',
            'Brooklyn Bridge',
            '9/11 Memorial'
        ],
        activities: [
            'Broadway shows',
            'Museum visits',
            'City tours',
            'Shopping',
            'Food tours',
            'Helicopter tours',
            'Sports events'
        ],
        packagePrices: {
            economy: 1199,
            premium: 1699,
            vip: 2999
        },
        badge: 'Urban',
        rating: 4.5,
        reviews: 3123,
        featured: false
    }
];

// Get all destinations
router.get('/', (req, res) => {
    try {
        const { featured, continent, minPrice, maxPrice } = req.query;
        
        let filteredDestinations = [...destinations];
        
        // Filter by featured status
        if (featured === 'true') {
            filteredDestinations = filteredDestinations.filter(d => d.featured);
        }
        
        // Filter by continent
        if (continent) {
            filteredDestinations = filteredDestinations.filter(d => 
                d.continent.toLowerCase() === continent.toLowerCase()
            );
        }
        
        // Filter by price range
        if (minPrice) {
            filteredDestinations = filteredDestinations.filter(d => d.price >= parseInt(minPrice));
        }
        if (maxPrice) {
            filteredDestinations = filteredDestinations.filter(d => d.price <= parseInt(maxPrice));
        }
        
        res.json({ destinations: filteredDestinations });
    } catch (error) {
        console.error('Get destinations error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get destination by ID
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const destination = destinations.find(d => d.id === id);
        
        if (!destination) {
            return res.status(404).json({ error: 'Destination not found' });
        }
        
        res.json({ destination });
    } catch (error) {
        console.error('Get destination error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Search destinations
router.post('/search', (req, res) => {
    try {
        const { query, filters } = req.body;
        
        if (!query) {
            return res.status(400).json({ error: 'Search query is required' });
        }
        
        let results = destinations.filter(d => 
            d.name.toLowerCase().includes(query.toLowerCase()) ||
            d.description.toLowerCase().includes(query.toLowerCase()) ||
            d.country.toLowerCase().includes(query.toLowerCase())
        );
        
        // Apply additional filters
        if (filters) {
            if (filters.continent) {
                results = results.filter(d => d.continent === filters.continent);
            }
            if (filters.minPrice) {
                results = results.filter(d => d.price >= filters.minPrice);
            }
            if (filters.maxPrice) {
                results = results.filter(d => d.price <= filters.maxPrice);
            }
            if (filters.duration) {
                results = results.filter(d => d.duration === filters.duration);
            }
        }
        
        res.json({ destinations: results, total: results.length });
    } catch (error) {
        console.error('Search destinations error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get continents
router.get('/continents', (req, res) => {
    try {
        const continents = [...new Set(destinations.map(d => d.continent))];
        res.json({ continents });
    } catch (error) {
        console.error('Get continents error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
