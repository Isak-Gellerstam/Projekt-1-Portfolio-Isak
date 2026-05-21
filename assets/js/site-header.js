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
                    <button class="nav-link dropdown-toggle" type="button" aria-haspopup="true" aria-expanded="false">Portfolio</button>
                    <ul>
                        <li><a class="nav-link" href="/portfolio.html">Visa Allt</a></li>
                        <li class="dropdown">
                            <button class="nav-link dropdown-toggle" type="button" aria-haspopup="true" aria-expanded="false">Uppgifter</button>
                            <ul>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_1/uppgift1.html">Uppgift 1: Hello world</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_2/uppgift2.html">Uppgift 2: Grundläggande element</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_3/uppgift3.html">Uppgift 3: Sökvägar & länkar</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_4/uppgift4.html">Uppgift 4: Img & Video</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_5/uppgift5.html">Uppgift 5: Flexbox</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_6/uppgift6.html">Uppgift 6: CSS Grid</a></li>
                                <li><a class="nav-link" href="/Uppgifter/Uppgift_7/uppgift7.html">Uppgift 7: Position</a></li>                            
                                <li class="dropdown">
                                    <button class="nav-link dropdown-toggle" type="button" aria-haspopup="true" aria-expanded="false">Uppgift 8: Animations</button>
                                    <ul>
                                        <li><a class="nav-link" href="/Uppgifter/Uppgift_8/uppgift8.html">Uppgift 8.1: Animations </a></li>
                                        <li><a class="nav-link" href="/Uppgifter/Uppgift_8/uppgift8.2.html">Uppgift 8.2: Animations </a></li>
                                    </ul>
                                </li>
                            </ul>
                        </li>
                        <li class="dropdown">
                            <button class="nav-link dropdown-toggle" type="button" aria-haspopup="true" aria-expanded="false">Projekt</button>
                            <ul>
                                <li><a class="nav-link" href="/portfolio.html">Projekt 1</a></li>
                                <li class="dropdown">
                                    <button class="nav-link dropdown-toggle" type="button" aria-haspopup="true" aria-expanded="false">Projekt 2</button>
                                    <ul>
                                        <li><a class="nav-link" href="/projekt/projekt-2/projekt-2-grunder.html">Grunderna</a></li>
                                        <li><a class="nav-link" href="/projekt/projekt-2/projekt-2-historia.html">Historia</a></li>
                                        <li><a class="nav-link" href="/projekt/projekt-2/projekt-2-tillganglighet.html">Tillgänglighet</a></li>
                                        <li><a class="nav-link" href="/projekt/projekt-2/projekt-2-DOM.html">Hur fungerar det?</a></li>
                                    </ul>
                                </li>
                                <li><a class="nav-link" href="/projekt/projekt-3-responivitet/responsive/index.html">Projekt 3</a></li>
                            </ul>
                        </li>
                    </ul>
                </li>
                <li><a class="nav-link" href="/about.html">Om</a></li>
            </ul>
        </div>

        <button class="hamburger-button" id="hamburger-button" type="button" aria-label="Öppna meny" aria-controls="primary-navigation" aria-expanded="false">
            <svg aria-hidden="true" fill="var(--clr-secondary)" class="icon-hamburger" viewBox="0 0 100 100" width="32" height="32">
                <rect class="line top" width="90" height="3" x="5" y="30" rx="2"></rect>
                <rect class="line middle" width="90" height="3" x="5" y="50" rx="2"></rect>
                <rect class="line bottom" width="50" height="3" x="45" y="70" rx="2"></rect>
            </svg>
        </button>
    </nav>
        `;

        this.initLogic();
        this.setActiveLink();
    }

    initLogic() {
        const primaryNavigation = this.querySelector("#primary-navigation");
        const btnHamburger = this.querySelector("#hamburger-button");

        if (primaryNavigation && btnHamburger) {
            const iconHamburger = btnHamburger.querySelector(".icon-hamburger");
            const mobileQuery = window.matchMedia("(width < 480px)");
            const dropdownToggles = this.querySelectorAll(".dropdown-toggle");

            const setDropdownState = (toggle, isExpanded) => {
                toggle.setAttribute("aria-expanded", String(isExpanded));
                toggle.parentElement.classList.toggle("expanded", isExpanded);
            };

            const closeDropdowns = (except = null) => {
                dropdownToggles.forEach((toggle) => {
                    if (toggle !== except && !toggle.parentElement.contains(except)) {
                        setDropdownState(toggle, false);
                    }
                });
            };

            const setMenuState = (isOpen) => {
                primaryNavigation.classList.toggle("open", isOpen);
                document.body.style.overflow = isOpen ? "hidden" : "";
                if (iconHamburger) iconHamburger.classList.toggle("morphToClose", isOpen);
                btnHamburger.setAttribute("aria-expanded", String(isOpen));
                btnHamburger.setAttribute("aria-label", isOpen ? "Stäng meny" : "Öppna meny");

                if (mobileQuery.matches) {
                    primaryNavigation.inert = !isOpen;
                } else {
                    primaryNavigation.inert = false;
                }

                if (!isOpen) {
                    closeDropdowns();
                }
            };

            btnHamburger.addEventListener("click", (e) => {
                e.stopPropagation();
                setMenuState(!primaryNavigation.classList.contains("open"));
            });

            dropdownToggles.forEach((toggle) => {
                toggle.addEventListener("click", (e) => {
                    e.stopPropagation();
                    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
                    closeDropdowns(toggle);
                    setDropdownState(toggle, !isExpanded);
                });
            });

            document.addEventListener("click", (e) => {
                if (!primaryNavigation.contains(e.target) && !btnHamburger.contains(e.target)) {
                    setMenuState(false);
                    closeDropdowns();
                }
            });

            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape") {
                    if (primaryNavigation.classList.contains("open")) {
                        setMenuState(false);
                        btnHamburger.focus();
                    } else {
                        closeDropdowns();
                    }
                }
            });

            const syncNavigationState = () => {
                if (!mobileQuery.matches) {
                    primaryNavigation.classList.remove("open");
                    primaryNavigation.inert = false;
                    document.body.style.overflow = "";
                    if (iconHamburger) iconHamburger.classList.remove("morphToClose");
                    btnHamburger.setAttribute("aria-expanded", "false");
                    btnHamburger.setAttribute("aria-label", "Öppna meny");
                    return;
                }

                setMenuState(primaryNavigation.classList.contains("open"));
            };

            syncNavigationState();
            mobileQuery.addEventListener("change", syncNavigationState);
        }
    }

    setActiveLink() {
        const currentPath = window.location.pathname.replace(/\/$/, "/index.html");

        this.querySelectorAll("a.nav-link[href]").forEach((link) => {
            const linkPath = new URL(link.getAttribute("href"), window.location.origin).pathname;

            if (linkPath === currentPath) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            }
        });
    }
}

customElements.define('site-header', SiteHeader);
