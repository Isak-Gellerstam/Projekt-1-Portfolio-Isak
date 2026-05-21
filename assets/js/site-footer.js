class SiteFooter extends HTMLElement {
    connectedCallback() {
        const year = new Date().getFullYear();

        this.innerHTML = `
    <footer class="site-footer">
        <div class="site-footer__inner">
            <div class="site-footer__brand">
                <span class="site-footer__name">Webbutveckling</span>
                <p>Portfolio med uppgifter och projekt inom HTML, CSS, JavaScript och tillgänglig webbdesign.</p>
            </div>

            <nav class="site-footer__nav" aria-label="Footer navigation">
                <h2 class="visually-hidden">Footer navigation</h2>
                <ul>
                    <li><a href="/index.html">Hem</a></li>
                    <li><a href="/portfolio.html">Portfolio</a></li>
                    <li><a href="/about.html">Om</a></li>
                    <li><a href="/projekt/projekt-2/projekt-2-grunder.html">Projekt 2</a></li>
                    <li><a href="/projekt/projekt-3-responivitet/responsive/index.html">Projekt 3</a></li>
                    <li><a href="mailto:lillebrorisakpeter.gellerstam@elev.ga.dbgy.se">Kontakt</a></li>
                </ul>
            </nav>
        </div>

        <div class="site-footer__bottom">
            <p>&copy; ${year} Webbutveckling. Alla rättigheter förbehållna.</p>
        </div>
    </footer>
        `;

        this.setActiveLink();
    }

    setActiveLink() {
        const currentPath = window.location.pathname.replace(/\/$/, "/index.html");

        this.querySelectorAll("a[href]").forEach((link) => {
            const href = link.getAttribute("href");

            if (href.startsWith("mailto:")) {
                return;
            }

            const linkPath = new URL(href, window.location.origin).pathname;

            if (linkPath === currentPath) {
                link.setAttribute("aria-current", "page");
            }
        });
    }
}

customElements.define("site-footer", SiteFooter);
