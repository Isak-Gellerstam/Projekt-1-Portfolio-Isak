class SiteHeader extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
    <nav aria-label="Huvudnavigering">
        <div class="flex-layout">
            <span class="logo-brand">Webbutveckling</span>
        </div>

        <div class="flex-layout">
            <ul class="primary-navigation" id="primary-navigation">
                <li><a class="nav-link" href="/index.html">Hem</a></li>
                <li class="dropdown">
                    <a class="nav-link" href="#">Portfolio</a>
                    <ul>
                        <li><a class="nav-link" href="/portfolio.html">Visa Allt</a></li>
                        <li class="dropdown">
                            <a class="nav-link" href="#">Uppgifter</a>
                            <ul>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_1/uppgift1.html">Uppgift 1: Hello world</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_2/uppgift2.html">Uppgift 2: Grundläggande element</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_3/uppgift3.html">Uppgift 3: Sökvägar & länkar</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_4/uppgift4.html">Uppgift 4: Img & Video</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_5/uppgift5.html">Uppgift 5: Flexbox</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_6/uppgift6.html">Uppgift 6: CSS Grid</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_7/uppgift7.html">Uppgift 7: Position</a></li>                            
                                <li class="dropdown">
                                    <a class="nav-link" href="/Uppgifter/Uppgift_8/uppgift8.html">Uppgift 8: Animations</a>
                                    <ul>
                                        <li><a class="nav-link" href="/Uppgifter/Uppgift_8/uppgift8.html">Uppgift 8.1: Animations </a></li>
                                        <li><a class="nav-link" href="/Uppgifter/Uppgift_8/uppgift8.2.html">Uppgift 8.2: Animations </a></li>
                                    </ul>
                                </li>
                            </ul>
                        </li>
                        <li class="dropdown">
                            <a class="nav-link" href="#">Projekt</a>
                            <ul>
                                <li><a class="nav-link" href="/portfolio.html">Projekt 1</a></li>
                                <li class="dropdown">
                                    <a class="nav-link" href="#">Projekt 2</a>
                                    <ul>
                                        <li><a class="nav-link" href="/projekt/projekt-2/projekt-2-grunder.html">Grunderna</a></li>
                                        <li><a class="nav-link" href="/projekt/projekt-2/projekt-2-historia.html">Historia</a></li>
                                        <li><a class="nav-link" href="/projekt/projekt-2/projekt-2-tillganglighet.html">Tillgänglighet</a></li>
                                        <li><a class="nav-link" href="/projekt/projekt-2/projekt-2-DOM.html">Hur fungerar det?</a></li>
                                    </ul>
                                </li>
                                <li><a class="nav-link" href="#">Största Projekt 3</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li><a class="nav-link" href="/about.html">Om</a></li>
            </ul>
        </div>

        <button class="hamburger-button" id="hamburger-button" aria-label="Öppna meny" aria-expanded="false">
            <svg aria-hidden="true" fill="var(--clr-secondary)" class="icon-hamburger" viewbox="0 0 100 100" width="32">
                <rect class="line top" width="90" height="3" x="5" y="30" rx="2"></rect>
                <rect class="line middle" width="90" height="3" x="5" y="50" rx="2"></rect>
                <rect class="line bottom" width="50" height="3" x="45" y="70" rx="2"></rect>
            </svg>
        </button>
    </nav>
        `;

        this.initLogic();
    }

    initLogic() {
        const primaryNavigation = this.querySelector("#primary-navigation");
        const btnHamburger = this.querySelector("#hamburger-button");

        if (primaryNavigation && btnHamburger) {
            const iconHamburger = btnHamburger.querySelector(".icon-hamburger");

            const closeMenu = () => {
                primaryNavigation.classList.remove("open");
                document.body.style.overflow = "";
                if (iconHamburger) iconHamburger.classList.remove("morphToClose");
                btnHamburger.setAttribute("aria-expanded", "false");
            };

            btnHamburger.addEventListener("click", (e) => {
                e.stopPropagation();
                const isOpened = primaryNavigation.classList.toggle("open");
                document.body.style.overflow = isOpened ? "hidden" : "";
                if (iconHamburger) iconHamburger.classList.toggle("morphToClose");
                btnHamburger.setAttribute("aria-expanded", isOpened);
            });

            // Logik för att fälla ut dropdowns via klick på mobil (istället för hover)
            const dropdownToggles = this.querySelectorAll('.dropdown > a');
            dropdownToggles.forEach(toggle => {
                toggle.addEventListener('click', (e) => {
                    if (window.innerWidth <= 768 && toggle.getAttribute('href') === '#') {
                        e.preventDefault();
                        e.stopPropagation();
                        toggle.parentElement.classList.toggle('expanded');
                    }
                });
            });

            document.addEventListener("click", (e) => {
                if (!primaryNavigation.contains(e.target) && !btnHamburger.contains(e.target)) {
                    closeMenu();
                }
            });

            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && primaryNavigation.classList.contains("open")) {
                    closeMenu();
                    btnHamburger.focus();
                }
            });
        }
    }
}

customElements.define('site-header', SiteHeader);
