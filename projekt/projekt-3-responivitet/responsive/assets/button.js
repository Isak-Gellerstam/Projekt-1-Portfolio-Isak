"use strict";

const primaryNavigation = document.getElementById("primary-navigation");
const btnHamburger = document.getElementById("hamburger-button");
const mobileNavigation = window.matchMedia("(width < 500px)");

function updateMenuState() {
    const isOpen = primaryNavigation.classList.contains("open");
    const isHiddenOnMobile = mobileNavigation.matches && !isOpen;

    btnHamburger.setAttribute("aria-expanded", String(isOpen));
    btnHamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    primaryNavigation.toggleAttribute("inert", isHiddenOnMobile);
    primaryNavigation.setAttribute("aria-hidden", String(isHiddenOnMobile));
}

function handleViewportChange() {
    if (!mobileNavigation.matches) {
        primaryNavigation.classList.remove("open");
    }

    updateMenuState();
}

btnHamburger.addEventListener("click", () => {
    primaryNavigation.classList.toggle("open");
    updateMenuState();
});

mobileNavigation.addEventListener("change", handleViewportChange);
updateMenuState();
