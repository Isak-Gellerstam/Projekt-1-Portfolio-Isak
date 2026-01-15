// jord med hjälp av AI

"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const primaryNavigation = document.getElementById("primary-navigation");
    const btnHamburger = document.getElementById("hamburger-button");
    const themeCheckbox = document.getElementById("input");

    // --- Theme Persistence Logic ---
    if (themeCheckbox) {
        // 1. Load saved theme
        const savedTheme = localStorage.getItem("theme");
        if (savedTheme === "dark") {
            themeCheckbox.checked = true;
        } else if (savedTheme === "light") {
            themeCheckbox.checked = false;
        }
        // If no saved theme, it defaults to the HTML 'checked' state (currently dark)

        // 2. Save theme on toggle
        themeCheckbox.addEventListener("change", () => {
            const theme = themeCheckbox.checked ? "dark" : "light";
            localStorage.setItem("theme", theme);
        });
    }

    // 1. Safety Check: Only run if elements exist
    if (primaryNavigation && btnHamburger) {
        const iconHamburger = btnHamburger.querySelector(".icon-hamburger");

        // Helper function to force close the menu
        const closeMenu = () => {
            primaryNavigation.classList.remove("open");
            document.body.style.overflow = ""; // Restore scrolling
            if (iconHamburger) iconHamburger.classList.remove("morphToClose");
            btnHamburger.setAttribute("aria-expanded", "false");
        };

        // Main Toggle Logic
        btnHamburger.addEventListener("click", (e) => {
            // Stop the click from bubbling to the document (prevents immediate closing)
            e.stopPropagation(); 
            
            const isOpened = primaryNavigation.classList.toggle("open");
            document.body.style.overflow = isOpened ? "hidden" : ""; // Disable scroll if open
            if (iconHamburger) iconHamburger.classList.toggle("morphToClose");
            
            btnHamburger.setAttribute("aria-expanded", isOpened);
        });

        // 2. UX Improvement: Close when clicking outside
        document.addEventListener("click", (e) => {
            if (!primaryNavigation.contains(e.target) && !btnHamburger.contains(e.target)) {
                closeMenu();
            }
        });

        // 3. Accessibility: Close on Escape key
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && primaryNavigation.classList.contains("open")) {
                closeMenu();
                btnHamburger.focus(); // Return focus to the button
            }
        });
    }
});