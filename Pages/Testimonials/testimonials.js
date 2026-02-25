// Testimonials Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Load header and footer
    loadHeader();
    loadFooter();
    
    // Animate testimonials
    animateTestimonials();
    
    // Add interactive features
    addTestimonialInteractions();
    
    // Filter testimonials
    initializeFilters();
});

function loadHeader() {
    fetch('../../Components/Header/header.html')
        .then(response => response.text())
        .then(data => {
            document.body.insertAdjacentHTML('afterbegin', data);
            initializeHeader();
        })
        .catch(error => console.error('Error loading header:', error));
}

function loadFooter() {
    fetch('../../Components/Footer/footer.html')
        .then(response => response.text())
        .then(data => {
            document.body.insertAdjacentHTML('beforeend', data);
            initializeFooter();
        })
        .catch(error => console.error('Error loading footer:', error));
}

function initializeHeader() {
    // Add scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.remove('active');
            }
        });
    }
}

function initializeFooter() {
    // Footer animations and interactions
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.1)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function animateTestimonials() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'cardEntrance 1s ease-out forwards';
            }
        });
    }, {
        threshold: 0.1
    });
    
    testimonialCards.forEach(card => observer.observe(card));
}

function addTestimonialInteractions() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    testimonialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add subtle animation to avatar
            const avatar = this.querySelector('.testimonial-avatar');
            if (avatar) {
                avatar.style.transform = 'scale(1.2) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const avatar = this.querySelector('.testimonial-avatar');
            if (avatar) {
                avatar.style.transform = 'scale(1) rotate(0deg)';
            }
        });
        
        // Add click to expand functionality
        card.addEventListener('click', function() {
            this.classList.toggle('expanded');
        });
    });
}

function initializeFilters() {
    // Create filter buttons
    const filterContainer = document.createElement('div');
    filterContainer.className = 'filter-container';
    filterContainer.innerHTML = `
        <button class="filter-btn active" data-filter="all">All</button>
        <button class="filter-btn" data-filter="5">5 Stars</button>
        <button class="filter-btn" data-filter="recent">Recent</button>
    `;
    
    // Insert filter container before testimonials grid
    const testimonialsGrid = document.querySelector('.testimonials-grid');
    if (testimonialsGrid) {
        testimonialsGrid.parentNode.insertBefore(filterContainer, testimonialsGrid);
        
        // Add filter functionality
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                
                // Filter testimonials
                const filter = this.dataset.filter;
                filterTestimonials(filter);
            });
        });
    }
}

function filterTestimonials(filter) {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    testimonialCards.forEach(card => {
        card.style.display = 'block';
        
        if (filter === '5') {
            const rating = card.querySelectorAll('.rating .fa-star').length;
            const halfStar = card.querySelector('.rating .fa-star-half-alt');
            if (rating < 5 || halfStar) {
                card.style.display = 'none';
            }
        } else if (filter === 'recent') {
            const dateText = card.querySelector('.date').textContent;
            const year = parseInt(dateText.split(' ')[1]);
            if (year < 2024) {
                card.style.display = 'none';
            }
        }
    });
}

// Add hover effects to CTA buttons
document.addEventListener('DOMContentLoaded', function() {
    const ctaButtons = document.querySelectorAll('.cta-buttons .btn');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Add smooth scroll behavior
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
