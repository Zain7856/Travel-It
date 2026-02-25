import loadHeader from "../../Components/Header/Header.js";
import loadFooter from "../../Components/Footer/Footer.js";

loadHeader();

// Contact form handler
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        timestamp: new Date().toISOString()
    };
    
    // Save to localStorage (in real app, this would send to server)
    let contacts = JSON.parse(localStorage.getItem('travel_contacts')) || [];
    contacts.push(contactData);
    localStorage.setItem('travel_contacts', JSON.stringify(contacts));
    
    // Show success message
    alert('Thank you for your message! We will get back to you within 24 hours.');
    
    // Reset form
    this.reset();
});

// Social media handlers
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        alert('Social media links would open here');
    });
});

// FAQ button handler
document.querySelector('.faq-section button').addEventListener('click', function() {
    alert('FAQ section would be implemented here');
});

loadFooter();
