import loadHeader from "../../Components/Header/Header.js";
import loadFooter from "../../Components/Footer/Footer.js";

loadHeader();

// Sign in form handler
document.getElementById('signin-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const email = formData.get('email');
    const password = formData.get('password');
    const remember = formData.get('remember');
    
    // Simple validation (in real app, this would be server-side)
    if (email && password) {
        // Create user session
        const user = {
            id: 'user_' + Date.now(),
            email: email,
            firstName: email.split('@')[0],
            lastName: 'User',
            loginTime: new Date().toISOString()
        };
        
        // Save to localStorage
        if (remember) {
            localStorage.setItem('travel_user', JSON.stringify(user));
        } else {
            sessionStorage.setItem('travel_user', JSON.stringify(user));
        }
        
        // Show success message
        alert('Sign in successful!');
        
        // Redirect to home or previous page
        const returnUrl = sessionStorage.getItem('travel_return_url') || '/Pages/Home/home.html';
        sessionStorage.removeItem('travel_return_url');
        window.location.href = returnUrl;
    } else {
        alert('Please fill in all fields');
    }
});

// Social auth handlers
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        alert('Social authentication would be implemented here');
    });
});

// Forgot password handler
document.querySelector('.forgot-link').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Password reset would be implemented here');
});

loadFooter();
