import loadHeader from "../../Components/Header/Header.js";
import loadFooter from "../../Components/Footer/Footer.js";

loadHeader();

// Global variables
let selectedPackage = null;
let selectedDestination = null;

// Package selection
const packageButtons = document.querySelectorAll('.package-btn');
packageButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        selectedPackage = this.dataset.package;
        
        // Remove previous selections
        packageButtons.forEach(b => b.classList.remove('selected'));
        this.classList.add('selected');
        
        // Check if both package and destination are selected
        checkBookingReady();
    });
});

// Destination selection
const destinationCards = document.querySelectorAll('.destination-card');
destinationCards.forEach(card => {
    card.addEventListener('click', function() {
        selectedDestination = this.dataset.destination;
        
        // Remove previous selections
        destinationCards.forEach(c => c.classList.remove('selected'));
        this.classList.add('selected');
        
        // Check if both package and destination are selected
        checkBookingReady();
    });
});

// Check if booking is ready
function checkBookingReady() {
    const bookingBtn = document.getElementById('btn-booking');
    if (selectedPackage && selectedDestination) {
        bookingBtn.textContent = `Book ${selectedPackage.charAt(0).toUpperCase() + selectedPackage.slice(1)} Package to ${selectedDestination.charAt(0).toUpperCase() + selectedDestination.slice(1)}`;
        bookingBtn.classList.add('ready');
    } else {
        bookingBtn.textContent = 'Start Booking';
        bookingBtn.classList.remove('ready');
    }
}

// Navigation handlers
const btnBooking = document.getElementById('btn-booking');
if (btnBooking) {
    btnBooking.onclick = function () {
        if (selectedPackage && selectedDestination) {
            // Store booking data in localStorage
            const bookingData = {
                package: selectedPackage,
                destination: selectedDestination,
                timestamp: new Date().toISOString()
            };
            localStorage.setItem('travel_booking_data', JSON.stringify(bookingData));
            
            // Redirect to booking page
            window.location.href = '/Pages/Booking/booking.html';
        } else {
            // Show message to select both
            alert('Please select both a package and a destination to continue with booking.');
        }
    };
}

// Navigation to home
const homeLinks = document.querySelectorAll('[data-nav="home"]');
homeLinks.forEach(link => {
    link.addEventListener('click', function() {
        window.location.href = '/Pages/Home/home.html';
    });
});

loadFooter();
