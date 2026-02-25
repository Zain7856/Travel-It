import loadHeader from "../../Components/Header/Header.js";
import loadFooter from "../../Components/Footer/Footer.js";

loadHeader();

// Sign up form handler
document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const firstName = formData.get('firstName');
    const lastName = formData.get('lastName');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    // Validation
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long!');
        return;
    }
    
    // Create user account
    const user = {
        id: 'user_' + Date.now(),
        firstName: firstName,
        lastName: lastName,
        email: email,
        createdAt: new Date().toISOString()
    };
    
    // Save to localStorage (in real app, this would be server-side)
    localStorage.setItem('travel_user', JSON.stringify(user));
    
    // Show success message
    alert('Account created successfully!');
    
    // Redirect to home
    window.location.href = '/Pages/Home/home.html';
});

// Social auth handlers
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        alert('Social authentication would be implemented here');
    });
});

loadFooter();
