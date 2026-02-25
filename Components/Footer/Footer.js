export default function loadFooter() {
    if (!document.querySelector('link[href*="footer.css"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/Components/Footer/footer.css';
        document.head.appendChild(link);
    }

    const footer = document.createElement('footer');
    footer.className = 'footer';

    const footerContent = document.createElement('div');
    footerContent.className = 'footer-content';

    // Footer Section 1 - Company Info
    const section1 = document.createElement('div');
    section1.className = 'footer-section';
    
    const companyTitle = document.createElement('h3');
    companyTitle.textContent = 'Travel';
    
    const companyDesc = document.createElement('p');
    companyDesc.textContent = 'Discover extraordinary destinations and create unforgettable memories with our premium travel experiences.';
    
    const socialLinks = document.createElement('div');
    socialLinks.className = 'social-links';
    
    const socialPlatforms = [
        { icon: 'fab fa-facebook', href: '#' },
        { icon: 'fab fa-twitter', href: '#' },
        { icon: 'fab fa-instagram', href: '#' },
        { icon: 'fab fa-linkedin', href: '#' }
    ];

    socialPlatforms.forEach((platform, index) => {
        const link = document.createElement('a');
        link.href = platform.href;
        link.className = 'social-link';
        link.innerHTML = `<i class="${platform.icon}"></i>`;
        socialLinks.appendChild(link);
    });

    section1.appendChild(companyTitle);
    section1.appendChild(companyDesc);
    section1.appendChild(socialLinks);

    // Footer Section 2 - Quick Links
    const section2 = document.createElement('div');
    section2.className = 'footer-section';
    
    const quickLinksTitle = document.createElement('h3');
    quickLinksTitle.textContent = 'Quick Links';
    
    const quickLinksList = document.createElement('ul');
    quickLinksList.className = 'footer-links';
    
    const quickLinks = [
        { text: 'Home', href: '/Pages/Home/home.html' },
        { text: 'About Us', href: '/Pages/About us/about.html' },
        { text: 'Packages', href: '/Pages/Packages/packages.html' },
        { text: 'Booking', href: '/Pages/Booking/booking.html' }
    ];

    quickLinks.forEach(link => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = link.href;
        a.textContent = link.text;
        a.onclick = function (e) {
            e.preventDefault();
            window.location.href = link.href;
        };
        li.appendChild(a);
        quickLinksList.appendChild(li);
    });

    section2.appendChild(quickLinksTitle);
    section2.appendChild(quickLinksList);

    // Footer Section 3 - Services
    const section3 = document.createElement('div');
    section3.className = 'footer-section';
    
    const servicesTitle = document.createElement('h3');
    servicesTitle.textContent = 'Services';
    
    const servicesList = document.createElement('ul');
    servicesList.className = 'footer-links';
    
    const services = [
        { text: 'Travel Planning', href: '#' },
        { text: 'Hotel Booking', href: '#' },
        { text: 'Flight Booking', href: '#' },
        { text: 'Tour Packages', href: '#' }
    ];

    services.forEach(service => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = service.href;
        a.textContent = service.text;
        a.onclick = function (e) {
            e.preventDefault();
            window.location.href = service.href;
        };
        li.appendChild(a);
        servicesList.appendChild(li);
    });

    section3.appendChild(servicesTitle);
    section3.appendChild(servicesList);

    // Footer Section 4 - Contact Info
    const section4 = document.createElement('div');
    section4.className = 'footer-section';
    
    const contactTitle = document.createElement('h3');
    contactTitle.textContent = 'Contact Us';
    
    const contactInfo = document.createElement('div');
    contactInfo.className = 'contact-info';
    
    const contactDetails = [
        { icon: 'fas fa-envelope', text: 'info@travel.com' },
        { icon: 'fas fa-phone', text: '+1 234 567 8900' },
        { icon: 'fas fa-map-marker-alt', text: '123 Travel Street, City, Country' }
    ];

    contactDetails.forEach(detail => {
        const p = document.createElement('p');
        p.innerHTML = `<i class="${detail.icon}"></i> ${detail.text}`;
        contactInfo.appendChild(p);
    });

    section4.appendChild(contactTitle);
    section4.appendChild(contactInfo);

    // Footer Bottom
    const footerBottom = document.createElement('div');
    footerBottom.className = 'footer-bottom';
    
    const copyright = document.createElement('p');
    copyright.textContent = ` ${new Date().getFullYear()} Travel. All rights reserved.`;
    
    footerBottom.appendChild(copyright);

    // Assemble Footer
    footerContent.appendChild(section1);
    footerContent.appendChild(section2);
    footerContent.appendChild(section3);
    footerContent.appendChild(section4);
    
    footer.appendChild(footerContent);
    footer.appendChild(footerBottom);

    document.body.appendChild(footer);
}