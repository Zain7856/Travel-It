import loadHeader from "../../Components/Header/Header.js";
import loadFooter from "../../Components/Footer/Footer.js";

loadHeader();

// Load user data
function loadUserData() {
    const user = JSON.parse(localStorage.getItem('travel_user')) || JSON.parse(sessionStorage.getItem('travel_user'));
    
    if (user) {
        document.getElementById('user-name').textContent = `${user.firstName} ${user.lastName}`;
        document.getElementById('user-email').textContent = user.email;
        
        if (user.createdAt) {
            const date = new Date(user.createdAt);
            document.getElementById('member-date').textContent = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
        } else if (user.loginTime) {
            const date = new Date(user.loginTime);
            document.getElementById('member-date').textContent = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
        }
    } else {
        // Redirect to sign in if not logged in
        window.location.href = '/Pages/Sign in/sign in.html';
    }
}

// Load bookings
function loadBookings() {
    const bookings = JSON.parse(localStorage.getItem('travel_bookings')) || [];
    const bookingsList = document.getElementById('bookings-list');
    
    if (bookings.length === 0) {
        bookingsList.innerHTML = `
            <div class="no-bookings">
                <i class="fas fa-suitcase"></i>
                <p>You haven't made any bookings yet.</p>
                <button class="btn btn-primary" onclick="window.location.href='/Pages/Packages/packages.html'">Browse Packages</button>
            </div>
        `;
        return;
    }
    
    bookingsList.innerHTML = bookings.map(booking => `
        <div class="booking-card">
            <div class="booking-header">
                <h3>${booking.destination.charAt(0).toUpperCase() + booking.destination.slice(1)}</h3>
                <span class="booking-status ${booking.status}">${booking.status}</span>
            </div>
            <div class="booking-details">
                <div class="booking-info">
                    <span class="label">Package:</span>
                    <span class="value">${booking.package.charAt(0).toUpperCase() + booking.package.slice(1)}</span>
                </div>
                <div class="booking-info">
                    <span class="label">Travelers:</span>
                    <span class="value">${booking.travelers.count}</span>
                </div>
                <div class="booking-info">
                    <span class="label">Total Price:</span>
                    <span class="value">${booking.totalPrice}</span>
                </div>
                <div class="booking-info">
                    <span class="label">Booking ID:</span>
                    <span class="value">${booking.bookingId}</span>
                </div>
            </div>
            <div class="booking-actions">
                <button class="btn btn-outline btn-sm" onclick="viewBookingDetails('${booking.bookingId}')">View Details</button>
                ${booking.status === 'confirmed' ? '<button class="btn btn-outline btn-sm" onclick="cancelBooking(\'' + booking.bookingId + '\')">Cancel</button>' : ''}
            </div>
        </div>
    `).join('');
}

// View booking details
function viewBookingDetails(bookingId) {
    const bookings = JSON.parse(localStorage.getItem('travel_bookings')) || [];
    const booking = bookings.find(b => b.bookingId === bookingId);
    
    if (booking) {
        alert(`Booking Details:\n\nDestination: ${booking.destination}\nPackage: ${booking.package}\nTravelers: ${booking.travelers.count}\nTotal: ${booking.totalPrice}\nStatus: ${booking.status}\nBooking ID: ${booking.bookingId}`);
    }
}

// Cancel booking
function cancelBooking(bookingId) {
    if (confirm('Are you sure you want to cancel this booking?')) {
        const bookings = JSON.parse(localStorage.getItem('travel_bookings')) || [];
        const bookingIndex = bookings.findIndex(b => b.bookingId === bookingId);
        
        if (bookingIndex !== -1) {
            bookings[bookingIndex].status = 'cancelled';
            localStorage.setItem('travel_bookings', JSON.stringify(bookings));
            loadBookings();
            alert('Booking cancelled successfully.');
        }
    }
}

// Navigation handlers
document.getElementById('btn-new-booking').addEventListener('click', function() {
    window.location.href = '/Pages/Packages/packages.html';
});

document.getElementById('btn-edit-profile').addEventListener('click', function() {
    alert('Profile editing would be implemented here');
});

document.getElementById('btn-logout').addEventListener('click', function() {
    if (confirm('Are you sure you want to sign out?')) {
        localStorage.removeItem('travel_user');
        sessionStorage.removeItem('travel_user');
        window.location.href = '/Pages/Home/home.html';
    }
});

// Settings handlers
document.querySelectorAll('.setting-card button').forEach(btn => {
    btn.addEventListener('click', function() {
        alert('Settings functionality would be implemented here');
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadUserData();
    loadBookings();
});

loadFooter();
