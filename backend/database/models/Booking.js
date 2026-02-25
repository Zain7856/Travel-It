const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    bookingId: {
        type: String,
        required: true,
        unique: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    package: {
        type: String,
        required: true,
        enum: ['economy', 'premium', 'vip']
    },
    destination: {
        type: String,
        required: true,
        enum: ['paris', 'dubai', 'santorini', 'rome', 'bali', 'newyork']
    },
    travelers: {
        count: {
            type: Number,
            required: true,
            min: 1,
            max: 10
        },
        primaryContact: {
            firstName: {
                type: String,
                required: true,
                trim: true
            },
            lastName: {
                type: String,
                required: true,
                trim: true
            },
            email: {
                type: String,
                required: true,
                lowercase: true,
                trim: true
            },
            phone: {
                type: String,
                trim: true
            },
            dateOfBirth: {
                type: Date
            },
            nationality: {
                type: String,
                trim: true
            },
            passportNumber: {
                type: String,
                trim: true
            }
        },
        additionalTravelers: [{
            firstName: {
                type: String,
                required: true,
                trim: true
            },
            lastName: {
                type: String,
                required: true,
                trim: true
            },
            dateOfBirth: {
                type: Date,
                required: true
            },
            nationality: {
                type: String,
                required: true,
                trim: true
            },
            passportNumber: {
                type: String,
                required: true,
                trim: true
            },
            relationship: {
                type: String,
                enum: ['spouse', 'child', 'family', 'friend'],
                required: true
            }
        }]
    },
    travelDates: {
        departureDate: {
            type: Date,
            required: true
        },
        returnDate: {
            type: Date,
            required: true
        },
        flexibility: {
            type: String,
            enum: ['fixed', 'flexible'],
            default: 'fixed'
        }
    },
    specialRequests: {
        type: String,
        trim: true,
        maxlength: 500
    },
    pricing: {
        basePrice: {
            type: Number,
            required: true
        },
        totalPrice: {
            type: Number,
            required: true
        },
        currency: {
            type: String,
            default: 'USD',
            enum: ['USD', 'EUR', 'GBP', 'JPY', 'CNY', 'AUD', 'CAD']
        },
        discounts: [{
            type: {
                type: String,
                enum: ['early-bird', 'group', 'seasonal', 'promotional']
            },
            amount: Number,
            description: String
        }]
    },
    payment: {
        status: {
            type: String,
            enum: ['pending', 'paid', 'refunded'],
            default: 'pending'
        },
        method: {
            type: String,
            enum: ['credit-card', 'debit-card', 'paypal', 'bank-transfer'],
            required: true
        },
        transactionId: String,
        paidAt: Date,
        refundedAt: Date,
        refundReason: String
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'paid', 'cancelled', 'completed', 'refunded'],
        default: 'pending'
    },
    documents: [{
        type: {
            type: String,
            enum: ['passport', 'visa', 'insurance', 'ticket', 'hotel-confirmation']
        },
        url: String,
        uploadedAt: {
            type: Date,
            default: Date.now
        },
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'pending'
        }
    }],
    itinerary: {
        flights: [{
            flightNumber: String,
            airline: String,
            departure: {
                airport: String,
                city: String,
                country: String,
                date: Date,
                time: String
            },
            arrival: {
                airport: String,
                city: String,
                country: String,
                date: Date,
                time: String
            },
            class: String,
            seatNumber: String
        }],
        accommodation: [{
            name: String,
            address: String,
            checkIn: Date,
            checkOut: Date,
            roomType: String,
            confirmationNumber: String
        }],
        transfers: [{
            type: {
                type: String,
                enum: ['airport-hotel', 'hotel-airport', 'city-tour', 'custom']
            },
            date: Date,
            time: String,
            details: String
        }],
        activities: [{
            name: String,
            date: Date,
            time: String,
            duration: String,
            location: String,
            confirmationNumber: String
        }]
    },
    notes: [{
        content: String,
        author: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        createdAt: {
            type: Date,
            default: Date.now
        },
        isInternal: {
            type: Boolean,
            default: false
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Indexes
bookingSchema.index({ bookingId: 1 });
bookingSchema.index({ user: 1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ createdAt: -1 });
bookingSchema.index({ 'travelDates.departureDate': 1 });

// Virtual for duration
bookingSchema.virtual('duration').get(function() {
    const departure = new Date(this.travelDates.departureDate);
    const returnDate = new Date(this.travelDates.returnDate);
    const diffTime = Math.abs(returnDate - departure);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
});

// Pre-save middleware
bookingSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Static methods
bookingSchema.statics.findByUser = function(userId) {
    return this.find({ user: userId }).sort({ createdAt: -1 });
};

bookingSchema.statics.findByStatus = function(status) {
    return this.find({ status }).sort({ createdAt: -1 });
};

bookingSchema.statics.findUpcoming = function() {
    const now = new Date();
    return this.find({
        'travelDates.departureDate': { $gte: now },
        status: { $in: ['confirmed', 'paid'] }
    }).sort({ 'travelDates.departureDate': 1 });
};

// Instance methods
bookingSchema.methods.updateStatus = function(newStatus) {
    this.status = newStatus;
    this.updatedAt = new Date();
    return this.save();
};

bookingSchema.methods.addNote = function(content, author, isInternal = false) {
    this.notes.push({
        content,
        author,
        isInternal,
        createdAt: new Date()
    });
    return this.save();
};

const Booking = mongoose.model('Booking', bookingSchema);

module.exports = Booking;
