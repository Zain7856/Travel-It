import loadHeader from "../../Components/Header/Header.js";
import loadFooter from "../../Components/Footer/Footer.js";

loadHeader();

// Navigation handlers
const btnExplore = document.getElementById('btn-explore');
if (btnExplore) {
    btnExplore.onclick = function () {
        window.location.href = '/Pages/Packages/packages.html';
    };
}

const btnHome = document.getElementById('btn-home');
if (btnHome) {
    btnHome.onclick = function () {
        window.location.href = '/Pages/Home/home.html';
    };
}

loadFooter();
