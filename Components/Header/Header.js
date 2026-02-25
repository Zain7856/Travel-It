export default function loadHeader() {
    // Check if user is logged in
    const currentUser = JSON.parse(localStorage.getItem('travel_user'));
    
    if (!document.querySelector('link[href*="global.css"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/assets/css/global.css';
        document.head.appendChild(link);
    }

    if (!document.querySelector('link[href*="header.css"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/Components/Header/header.css';
        document.head.appendChild(link);
    }

    const header = document.createElement('header');
    header.id = 'header';
    header.className = 'header';

    const headerContent = document.createElement('div');
    headerContent.className = 'header-content';

    const logo = document.createElement('a');
    logo.href = '/Pages/Home/home.html';
    logo.className = 'logo';
    logo.onclick = function (e) {
        e.preventDefault();
        window.location.href = '/Pages/Home/home.html';
    };

    const logoText = document.createElement('span');
    logoText.className = 'logo-text';
    logoText.textContent = 'Travel';

    logo.appendChild(logoText);

    const nav = document.createElement('nav');
    nav.className = 'nav';

    const navItems = [
        { label: 'Home', href: '/Pages/Home/home.html' },
        { label: 'About', href: '/Pages/About us/about.html' },
        { label: 'Packages', href: '/Pages/Packages/packages.html' },
        { label: 'Booking', href: '/Pages/Booking/booking.html' },
        { label: 'Testimonials', href: '/Pages/Testimonials/testimonials.html' },
        { label: 'Contact', href: '/Pages/Contact/contact.html' },
    ];

    navItems.forEach(item => {
        const a = document.createElement('a');
        a.href = item.href;
        a.className = 'nav-link';
        a.textContent = item.label;

        a.onclick = function (e) {
            e.preventDefault();
            window.location.href = item.href;
        };

        nav.appendChild(a);
    });

    const userMenu = document.createElement('div');
    userMenu.className = 'user-menu';

    if (currentUser) {
        const userAvatar = document.createElement('div');
        userAvatar.className = 'user-avatar';
        userAvatar.textContent = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U';
        
        const userName = document.createElement('span');
        userName.className = 'user-name';
        userName.textContent = currentUser.name || 'User';

        const userProfileLink = document.createElement('a');
        userProfileLink.href = '/Pages/Profile/profile.html';
        userProfileLink.className = 'user-profile-link';
        userProfileLink.style.display = 'flex';
        userProfileLink.style.alignItems = 'center';
        userProfileLink.style.gap = '0.5rem';
        userProfileLink.style.textDecoration = 'none';
        userProfileLink.style.color = 'inherit';
        
        userProfileLink.onclick = function (e) {
            e.preventDefault();
            window.location.href = '/Pages/Profile/profile.html';
        };

        userProfileLink.appendChild(userAvatar);
        userProfileLink.appendChild(userName);
        userMenu.appendChild(userProfileLink);
    } else {
        const signUpBtn = document.createElement('a');
        signUpBtn.href = '/Pages/Sign up/sign up.html';
        signUpBtn.className = 'nav-link';
        signUpBtn.textContent = 'Sign Up';
        signUpBtn.style.background = 'rgba(255, 255, 255, 0.2)';
        signUpBtn.onclick = function (e) {
            e.preventDefault();
            window.location.href = '/Pages/Sign up/sign up.html';
        };
        userMenu.appendChild(signUpBtn);
    }

    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';

    for (let i = 0; i < 3; i++) {
        const span = document.createElement('span');
        hamburger.appendChild(span);
    }

    headerContent.appendChild(logo);
    headerContent.appendChild(nav);
    headerContent.appendChild(userMenu);
    headerContent.appendChild(hamburger);

    header.appendChild(headerContent);

    // Mobile menu
    const mobileMenu = document.createElement('div');
    mobileMenu.className = 'mobile-menu';
    
    const mobileMenuContent = document.createElement('div');
    mobileMenuContent.className = 'mobile-menu-content';

    navItems.forEach(item => {
        const a = document.createElement('a');
        a.href = item.href;
        a.className = 'mobile-nav-link';
        a.textContent = item.label;

        a.onclick = function (e) {
            e.preventDefault();
            window.location.href = item.href;
            mobileMenu.classList.remove('active');
        };

        mobileMenuContent.appendChild(a);
    });

    mobileMenu.appendChild(mobileMenuContent);
    header.appendChild(mobileMenu);

    hamburger.onclick = function () {
        mobileMenu.classList.toggle('active');
    };

    document.body.prepend(header);
}