import loadHeader from "../../Components/Header/Header.js";
import loadFooter from "../../Components/Footer/Footer.js";

loadHeader();

// Load destinations from API
async function loadDestinations() {
    try {
        const response = await travelAPI.getDestinations();
        const destinations = response.destinations;
        
        // Update destination cards with real data
        updateDestinationCards(destinations);
    } catch (error) {
        console.log('Using fallback destinations');
        // Fallback to static destinations if API fails
    }
}

// Update destination cards with API data
function updateDestinationCards(destinations) {
    destinations.forEach((dest, index) => {
        const card = document.getElementById(`destination-${dest.id}`);
        if (card) {
            const imageElement = card.querySelector('.destination-image img');
            const nameElement = card.querySelector('.destination-info h3');
            const descElement = card.querySelector('.destination-info p');
            const priceElement = card.querySelector('.price');
            const durationElement = card.querySelector('.duration');
            
            if (imageElement) imageElement.src = dest.image;
            if (nameElement) nameElement.textContent = dest.name;
            if (descElement) descElement.textContent = dest.description || 'Amazing destination awaits';
            if (priceElement) priceElement.textContent = `From $${dest.price}`;
            if (durationElement) durationElement.textContent = `${dest.duration}`;
        }
    });
}

// Load packages from API
async function loadPackages() {
    try {
        const response = await travelAPI.getPackages();
        const packages = response.packages;
        console.log('Available packages:', packages);
    } catch (error) {
        console.log('Using fallback packages');
    }
}

// Navigation handlers
const btnExplore = document.getElementById('btn-explore');
if (btnExplore) {
    btnExplore.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const btnAbout = document.getElementById('btn-about');
if (btnAbout) {
    btnAbout.onclick = function () {
        window.location.href = '/Pages/About us/about.html';
    };
}

const btnViewAll = document.getElementById('btn-view-all');
if (btnViewAll) {
    btnViewAll.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const btnStartBooking = document.getElementById('btn-start-booking');
if (btnStartBooking) {
    btnStartBooking.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const btnContact = document.getElementById('btn-contact');
if (btnContact) {
    btnContact.onclick = function () {
        window.location.href = '/Pages/Contact/contact.html';
    };
}

// Destination card handlers
const destinationParis = document.getElementById('destination-paris');
if (destinationParis) {
    destinationParis.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const destinationDubai = document.getElementById('destination-dubai');
if (destinationDubai) {
    destinationDubai.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const destinationSantorini = document.getElementById('destination-santorini');
if (destinationSantorini) {
    destinationSantorini.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const destinationTokyo = document.getElementById('destination-tokyo');
if (destinationTokyo) {
    destinationTokyo.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const destinationBali = document.getElementById('destination-bali');
if (destinationBali) {
    destinationBali.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const destinationLondon = document.getElementById('destination-london');
if (destinationLondon) {
    destinationLondon.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const destinationNewyork = document.getElementById('destination-newyork');
if (destinationNewyork) {
    destinationNewyork.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const destinationSydney = document.getElementById('destination-sydney');
if (destinationSydney) {
    destinationSydney.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const destinationDubai2 = document.getElementById('destination-dubai2');
if (destinationDubai2) {
    destinationDubai2.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const destinationRome = document.getElementById('destination-rome');
if (destinationRome) {
    destinationRome.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const destinationEgypt = document.getElementById('destination-egypt');
if (destinationEgypt) {
    destinationEgypt.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

// Initialize API data
document.addEventListener('DOMContentLoaded', () => {
    loadDestinations();
    loadPackages();
});

loadFooter();
