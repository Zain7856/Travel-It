const express = require('express');
const router = express.Router();

// Global search across all entities
router.post('/', (req, res) => {
    try {
        const { query, filters } = req.body;
        
        if (!query) {
            return res.status(400).json({ error: 'Search query is required' });
        }
        
        const searchTerm = query.toLowerCase();
        
        // Mock data for search (in real app, this would query database)
        const mockResults = {
            destinations: [
                {
                    id: 'paris',
                    name: 'Paris, France',
                    description: 'The City of Light awaits with iconic landmarks',
                    relevance: 95
                },
                {
                    id: 'dubai',
                    name: 'Dubai, UAE',
                    description: 'Futuristic skyline and luxury shopping',
                    relevance: 90
                },
                {
                    id: 'santorini',
                    name: 'Santorini, Greece',
                    description: 'Whitewashed buildings and spectacular sunsets',
                    relevance: 85
                }
            ].filter(d => 
                d.name.toLowerCase().includes(searchTerm) || 
                d.description.toLowerCase().includes(searchTerm)
            ),
            
            packages: [
                {
                    id: 'economy',
                    name: 'Economy Package',
                    description: 'Budget-friendly travel package with essential amenities',
                    relevance: 80
                },
                {
                    id: 'premium',
                    name: 'Premium Package',
                    description: 'Enhanced travel experience with premium amenities',
                    relevance: 85
                },
                {
                    id: 'vip',
                    name: 'VIP Package',
                    description: 'Luxury travel package with exclusive amenities',
                    relevance: 90
                }
            ].filter(p => 
                p.name.toLowerCase().includes(searchTerm) || 
                p.description.toLowerCase().includes(searchTerm)
            ),
            
            bookings: [
                {
                    id: 'BK123456',
                    destination: 'Paris',
                    package: 'Premium',
                    status: 'confirmed',
                    relevance: 75
                }
            ].filter(b => 
                b.destination.toLowerCase().includes(searchTerm) || 
                b.package.toLowerCase().includes(searchTerm)
            ),
            
            users: [
                {
                    id: 'USR123456',
                    name: 'John Doe',
                    email: 'john@example.com',
                    relevance: 70
                }
            ].filter(u => 
                u.name.toLowerCase().includes(searchTerm) || 
                u.email.toLowerCase().includes(searchTerm)
            ),
            
            contacts: [
                {
                    id: 'CT123456',
                    name: 'Alice Johnson',
                    email: 'alice@example.com',
                    subject: 'booking',
                    message: 'I need help with my booking',
                    relevance: 65
                }
            ].filter(c => 
                c.name.toLowerCase().includes(searchTerm) || 
                c.email.toLowerCase().includes(searchTerm) ||
                c.message.toLowerCase().includes(searchTerm)
            )
        };
        
        // Apply filters if provided
        if (filters) {
            if (filters.type) {
                const type = filters.type.toLowerCase();
                switch (type) {
                    case 'destinations':
                        mockResults.packages = [];
                        mockResults.bookings = [];
                        mockResults.users = [];
                        mockResults.contacts = [];
                        break;
                    case 'packages':
                        mockResults.destinations = [];
                        mockResults.bookings = [];
                        mockResults.users = [];
                        mockResults.contacts = [];
                        break;
                    case 'bookings':
                        mockResults.destinations = [];
                        mockResults.packages = [];
                        mockResults.users = [];
                        mockResults.contacts = [];
                        break;
                    case 'users':
                        mockResults.destinations = [];
                        mockResults.packages = [];
                        mockResults.bookings = [];
                        mockResults.contacts = [];
                        break;
                    case 'contacts':
                        mockResults.destinations = [];
                        mockResults.packages = [];
                        mockResults.bookings = [];
                        mockResults.users = [];
                        break;
                }
            }
            
            if (filters.status) {
                const status = filters.status.toLowerCase();
                mockResults.bookings = mockResults.bookings.filter(b => 
                    b.status.toLowerCase() === status
                );
            }
            
            if (filters.minPrice) {
                mockResults.packages = mockResults.packages.filter(p => 
                    p.price >= filters.minPrice
                );
            }
            
            if (filters.maxPrice) {
                mockResults.packages = mockResults.packages.filter(p => 
                    p.price <= filters.maxPrice
                );
            }
        }
        
        // Calculate total results
        const totalResults = Object.values(mockResults).reduce((sum, arr) => sum + arr.length, 0);
        
        res.json({ 
            results: mockResults,
            total: totalResults,
            query: searchTerm
        });
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Search suggestions
router.get('/suggestions', (req, res) => {
    try {
        const { query } = req.query;
        
        if (!query) {
            return res.status(400).json({ error: 'Query parameter is required' });
        }
        
        const searchTerm = query.toLowerCase();
        
        // Mock suggestions
        const suggestions = [
            { type: 'destination', text: 'Paris, France', icon: '🗺' },
            { type: 'destination', text: 'Dubai, UAE', icon: '🏙️' },
            { type: 'destination', text: 'Santorini, Greece', icon: '🏝️' },
            { type: 'package', text: 'Economy Package', icon: '💰' },
            { type: 'package', text: 'Premium Package', icon: '⭐' },
            { type: 'package', text: 'VIP Package', icon: '👑' },
            { type: 'activity', text: 'City Tours', icon: '🚶' },
            { type: 'activity', text: 'Beach Activities', icon: '🏖️' },
            { type: 'activity', text: 'Museum Visits', icon: '🏛️' }
        ].filter(s => 
            s.text.toLowerCase().includes(searchTerm)
        ).slice(0, 10);
        
        res.json({ suggestions });
    } catch (error) {
        console.error('Search suggestions error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Popular searches
router.get('/popular', (req, res) => {
    try {
        const popularSearches = [
            { query: 'Paris', count: 1250 },
            { query: 'Dubai', count: 980 },
            { query: 'Santorini', count: 756 },
            { query: 'Economy Package', count: 543 },
            { query: 'Premium Package', count: 432 },
            { query: 'VIP Package', count: 321 },
            { query: 'City Tours', count: 289 },
            { query: 'Beach Activities', count: 198 },
            { query: 'Museum Visits', count: 156 }
        ];
        
        res.json({ popular: popularSearches });
    } catch (error) {
        console.error('Popular searches error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Search analytics
router.get('/analytics', (req, res) => {
    try {
        const analytics = {
            totalSearches: 15420,
            todaySearches: 234,
            topQueries: [
                { query: 'Paris', count: 1250 },
                { query: 'Dubai', count: 980 },
                { query: 'Santorini', count: 756 }
            ],
            searchTrends: [
                { date: '2024-01-15', searches: 234 },
                { date: '2024-01-14', searches: 198 },
                { date: '2024-01-13', searches: 187 }
            ],
            categoryBreakdown: {
                destinations: 45,
                packages: 32,
                bookings: 15,
                users: 8
            }
        };
        
        res.json({ analytics });
    } catch (error) {
        console.error('Search analytics error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
