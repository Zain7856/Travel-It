const validator = require('validator');

class BookingService {
    constructor() {
        this.bookings = []; // In-memory storage (for demo)
    }

    // Create new booking
    createBooking(bookingData) {
        const {
            package: packageType,
            destination,
            travelers,
            travel,
            payment
        } = bookingData;

        // Validation
        if (!packageType || !destination || !travelers) {
            throw new Error('Missing required booking information');
        }

        if (!travelers.firstName || !travelers.lastName || !travelers.email) {
            throw new Error('Missing traveler information');
        }

        if (!validator.isEmail(travelers.email)) {
            throw new Error('Invalid email format');
        }

        // Validate package
        const validPackages = ['economy', 'premium', 'vip'];
        if (!validPackages.includes(packageType)) {
            throw new Error('Invalid package type');
        }

        // Validate destination
        const validDestinations = ['paris', 'dubai', 'santorini', 'rome', 'bali', 'newyork'];
        if (!validDestinations.includes(destination)) {
            throw new Error('Invalid destination');
        }

        // Calculate total price
        const packagePrices = {
            economy: 899,
            premium: 1299,
            vip: 2299
        };

        const travelersCount = parseInt(travelers.count) || 1;
        const packagePrice = packagePrices[packageType];
        const totalPrice = packagePrice * travelersCount;

        const booking = {
            id: this.generateBookingId(),
            package: packageType,
            destination,
            travelers: {
                count: travelersCount,
                firstName: validator.escape(travelers.firstName),
                lastName: validator.escape(travelers.lastName),
                email: validator.escape(travelers.email),
                phone: travelers.phone ? validator.escape(travelers.phone) : ''
            },
            travel: {
                departureDate: travel.departureDate || '',
                returnDate: travel.returnDate || '',
                specialRequests: travel.specialRequests ? validator.escape(travel.specialRequests) : ''
            },
            payment: {
                cardNumber: payment.cardNumber ? payment.cardNumber.slice(-4) : '',
                cardName: payment.cardName ? validator.escape(payment.cardName) : '',
                expiry: payment.expiry ? validator.escape(payment.expiry) : ''
            },
            totalPrice: `$${totalPrice}`,
            status: 'confirmed',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.bookings.push(booking);
        return booking;
    }

    // Get bookings by user email
    getBookingsByUser(userEmail) {
        if (!validator.isEmail(userEmail)) {
            throw new Error('Invalid email format');
        }

        return this.bookings.filter(booking => 
            booking.travelers.email === userEmail
        );
    }

    // Get booking by ID
    getBookingById(bookingId) {
        const booking = this.bookings.find(b => b.id === bookingId);
        if (!booking) {
            throw new Error('Booking not found');
        }
        return booking;
    }

    // Update booking status
    updateBookingStatus(bookingId, status) {
        const validStatuses = ['confirmed', 'pending', 'cancelled'];
        if (!validStatuses.includes(status)) {
            throw new Error('Invalid status');
        }

        const bookingIndex = this.bookings.findIndex(b => b.id === bookingId);
        if (bookingIndex === -1) {
            throw new Error('Booking not found');
        }

        this.bookings[bookingIndex].status = status;
        this.bookings[bookingIndex].updatedAt = new Date().toISOString();
        
        return this.bookings[bookingIndex];
    }

    // Cancel booking
    cancelBooking(bookingId) {
        return this.updateBookingStatus(bookingId, 'cancelled');
    }

    // Get all bookings (admin)
    getAllBookings() {
        return this.bookings;
    }

    // Get booking statistics
    getBookingStats() {
        const stats = {
            total: this.bookings.length,
            confirmed: this.bookings.filter(b => b.status === 'confirmed').length,
            pending: this.bookings.filter(b => b.status === 'pending').length,
            cancelled: this.bookings.filter(b => b.status === 'cancelled').length,
            byPackage: {},
            byDestination: {},
            totalRevenue: 0
        };

        // Calculate stats by package
        this.bookings.forEach(booking => {
            stats.byPackage[booking.package] = (stats.byPackage[booking.package] || 0) + 1;
            stats.byDestination[booking.destination] = (stats.byDestination[booking.destination] || 0) + 1;
            
            // Calculate revenue (only for confirmed bookings)
            if (booking.status === 'confirmed') {
                const price = parseInt(booking.totalPrice.replace('$', ''));
                stats.totalRevenue += price;
            }
        });

        return stats;
    }

    // Search bookings
    searchBookings(criteria) {
        let results = [...this.bookings];

        if (criteria.status) {
            results = results.filter(b => b.status === criteria.status);
        }

        if (criteria.package) {
            results = results.filter(b => b.package === criteria.package);
        }

        if (criteria.destination) {
            results = results.filter(b => b.destination === criteria.destination);
        }

        if (criteria.userEmail) {
            results = results.filter(b => b.travelers.email === criteria.userEmail);
        }

        if (criteria.dateFrom) {
            const fromDate = new Date(criteria.dateFrom);
            results = results.filter(b => new Date(b.createdAt) >= fromDate);
        }

        if (criteria.dateTo) {
            const toDate = new Date(criteria.dateTo);
            results = results.filter(b => new Date(b.createdAt) <= toDate);
        }

        return results;
    }

    // Helper method
    generateBookingId() {
        return 'BK' + Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
}

module.exports = new BookingService();
