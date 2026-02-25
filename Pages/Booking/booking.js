import loadHeader from "../../Components/Header/Header.js";
import loadFooter from "../../Components/Footer/Footer.js";

loadHeader();

// Package pricing
const packagePrices = {
    economy: 899,
    premium: 1299,
    vip: 22000
};

// Load booking data from localStorage
let bookingData = JSON.parse(localStorage.getItem('travel_booking_data')) || {};

// Initialize booking summary
function initializeBookingSummary() {
    if (bookingData.package && bookingData.destination) {
        document.getElementById('summary-package').textContent = bookingData.package.charAt(0).toUpperCase() + bookingData.package.slice(1);
        document.getElementById('summary-destination').textContent = bookingData.destination.charAt(0).toUpperCase() + bookingData.destination.slice(1);
        document.getElementById('summary-price').textContent = `$${packagePrices[bookingData.package]}`;
        updateTotalPrice();
    } else {
        // Redirect to packages if no booking data
        window.location.href = '/Pages/Packages/packages.html';
    }
}

// Update total price
function updateTotalPrice() {
    const travelersCount = parseInt(document.getElementById('travelers-count').value) || 1;
    const packagePrice = packagePrices[bookingData.package] || 0;
    const totalPrice = packagePrice * travelersCount;
    document.getElementById('summary-total').textContent = `$${totalPrice}`;
}

// Event listeners
document.getElementById('travelers-count').addEventListener('input', updateTotalPrice);

// Form submission
document.getElementById('booking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('travel_user'));
    
    if (!currentUser) {
        alert('Please sign in to complete your booking.');
        window.location.href = '/Pages/Sign in/sign in.html';
        return;
    }
    
    // Collect form data
    const formData = new FormData(this);
    const bookingDetails = {
        ...bookingData,
        travelers: {
            count: parseInt(formData.get('travelersCount')) || 1,
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone')
        },
        travel: {
            departureDate: formData.get('departureDate'),
            returnDate: formData.get('returnDate'),
            specialRequests: formData.get('specialRequests')
        },
        payment: {
            cardNumber: formData.get('cardNumber').slice(-4), // Only store last 4 digits
            cardName: formData.get('cardName'),
            expiry: formData.get('expiry')
        },
        totalPrice: document.getElementById('summary-total').textContent,
        bookingId: 'BK' + Date.now(),
        timestamp: new Date().toISOString(),
        status: 'confirmed'
    };
    
    // Save booking to localStorage
    let bookings = JSON.parse(localStorage.getItem('travel_bookings')) || [];
    bookings.push(bookingDetails);
    localStorage.setItem('travel_bookings', JSON.stringify(bookings));
    
    // Clear booking data
    localStorage.removeItem('travel_booking_data');
    
    // Show success message
    alert('Booking confirmed! Your booking ID is: ' + bookingDetails.bookingId);
    
    // Redirect to profile
    window.location.href = '/Pages/Profile/profile.html';
});

// Cancel booking
document.getElementById('btn-cancel').addEventListener('click', function() {
    if (confirm('Are you sure you want to cancel this booking?')) {
        localStorage.removeItem('travel_booking_data');
        window.location.href = '/Pages/Packages/packages.html';
    }
});

// Set minimum dates for date inputs
function setMinDates() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('departure-date').setAttribute('min', today);
    
    document.getElementById('departure-date').addEventListener('change', function() {
        const departureDate = new Date(this.value);
        const minReturnDate = new Date(departureDate);
        minReturnDate.setDate(minReturnDate.getDate() + 1);
        document.getElementById('return-date').setAttribute('min', minReturnDate.toISOString().split('T')[0]);
    });
}

// Format card number input
document.getElementById('card-number').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formattedValue;
});

// Format expiry date input
document.getElementById('expiry').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    e.target.value = value;
});

// Format CVV input
document.getElementById('cvv').addEventListener('input', function(e) {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 3);
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeBookingSummary();
    setMinDates();
});

loadFooter();
