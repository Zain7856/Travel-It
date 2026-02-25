const express = require('express');
const validator = require('validator');
const router = express.Router();

// In-memory database (for demo purposes)
const bookings = [];

// Helper functions
const generateId = () => 'BK' + Date.now().toString(36) + Math.random().toString(36).substr(2);

// Create booking
router.post('/', (req, res) => {
    try {
        const bookingData = req.body;
        
        // Validation
        if (!bookingData.package || !bookingData.destination || !bookingData.travelers) {
            return res.status(400).json({ error: 'Missing required booking information' });
        }

        if (!bookingData.travelers.firstName || !bookingData.travelers.lastName || !bookingData.travelers.email) {
            return res.status(400).json({ error: 'Missing traveler information' });
        }

        if (!validator.isEmail(bookingData.travelers.email)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        // Validate package
        const validPackages = ['economy', 'premium', 'vip'];
        if (!validPackages.includes(bookingData.package)) {
            return res.status(400).json({ error: 'Invalid package type' });
        }

        // Validate destination
        const validDestinations = ['paris', 'dubai', 'santorini', 'rome', 'bali', 'newyork'];
        if (!validDestinations.includes(bookingData.destination)) {
            return res.status(400).json({ error: 'Invalid destination' });
        }

        // Calculate total price
        const packagePrices = {
            economy: 899,
            premium: 1299,
            vip: 2299
        };

        const travelersCount = parseInt(bookingData.travelers.count) || 1;
        const packagePrice = packagePrices[bookingData.package];
        const totalPrice = packagePrice * travelersCount;

        const booking = {
            id: generateId(),
            package: bookingData.package,
            destination: bookingData.destination,
            travelers: {
                count: travelersCount,
                firstName: validator.escape(bookingData.travelers.firstName),
                lastName: validator.escape(bookingData.travelers.lastName),
                email: validator.escape(bookingData.travelers.email),
                phone: bookingData.travelers.phone ? validator.escape(bookingData.travelers.phone) : ''
            },
            travel: {
                departureDate: bookingData.travel.departureDate || '',
                returnDate: bookingData.travel.returnDate || '',
                specialRequests: bookingData.travel.specialRequests ? validator.escape(bookingData.travel.specialRequests) : ''
            },
            payment: {
                cardNumber: bookingData.payment.cardNumber ? bookingData.payment.cardNumber.slice(-4) : '',
                cardName: bookingData.payment.cardName ? validator.escape(bookingData.payment.cardName) : '',
                expiry: bookingData.payment.expiry ? validator.escape(bookingData.payment.expiry) : ''
            },
            totalPrice: `$${totalPrice}`,
            status: 'confirmed',
            timestamp: new Date().toISOString()
        };

        bookings.push(booking);
        res.status(201).json({ 
            booking, 
            message: 'Booking created successfully' 
        });
    } catch (error) {
        console.error('Booking error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get user bookings
router.get('/:userEmail', (req, res) => {
    try {
        const { userEmail } = req.params;
        
        if (!validator.isEmail(userEmail)) {
            return res.status(400).json({ error: 'Invalid email format' });
        }

        const userBookings = bookings.filter(booking => 
            booking.travelers.email === userEmail
        );

        res.json({ bookings: userBookings });
    } catch (error) {
        console.error('Get bookings error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Update booking status
router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        const validStatuses = ['confirmed', 'pending', 'cancelled'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }
        
        const bookingIndex = bookings.findIndex(booking => booking.id === id);
        if (bookingIndex === -1) {
            return res.status(404).json({ error: 'Booking not found' });
        }

        bookings[bookingIndex].status = status;
        bookings[bookingIndex].updatedAt = new Date().toISOString();
        
        res.json({ 
            booking: bookings[bookingIndex], 
            message: 'Booking updated successfully' 
        });
    } catch (error) {
        console.error('Update booking error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get all bookings (admin)
router.get('/', (req, res) => {
    try {
        res.json({ bookings });
    } catch (error) {
        console.error('Get all bookings error:', error);
        res.status(500).json({ error: 'Server error' });
    }
});

module.exports = router;
