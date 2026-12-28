import "./css/main.css";

import navbarHtml from "./sections/navbar/navbar.html?raw";
import heroHtml from "./sections/hero/hero.html?raw";
import servicesHtml from "./sections/services/services.html?raw";
import productsHtml from "./sections/products/products.html?raw";
import waveFocusHtml from "./sections/wave-focus/wave-focus.html?raw";
import whyChooseWaveHtml from "./sections/why-choose-wave/why-choose-wave.html?raw";
import footerHtml from "./sections/footer/footer.html?raw";
import newsletterHtml from "./sections/newsletter/newsletter.html?raw";

import { initHeroSlider } from "./sections/hero/hero.js";
import { initProducts } from "./sections/products/products.js";
import { initWaveFocus } from "./sections/wave-focus/wave-focus.js";
import { initWhyChooseWave } from "./sections/why-choose-wave/why-choose-wave.js";
import { initFooter } from "./sections/footer/footer.js";

/* SECTION LOADER */
function loadSection(id, html) {
    const container = document.getElementById(id);
    if (!container) {
        console.error(`Section container #${id} not found.`);
        return false;
    }
    container.innerHTML = html;
    return true;
}

/* LOAD PAGE SECTIONS */
loadSection("navbar", navbarHtml);
loadSection("hero", heroHtml);
loadSection("services", servicesHtml);
loadSection("products", productsHtml);
loadSection("wave-focus", waveFocusHtml);
loadSection("why-choose-wave", whyChooseWaveHtml);
loadSection("newsletter-container", newsletterHtml);
loadSection("footer-container", footerHtml);

/* THEME SYSTEM: LIGHT IS THE DEFAULT */
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("wave-theme");
const initialTheme = savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light";
document.documentElement.setAttribute("data-theme", initialTheme);

function updateThemeToggle() {
    if (!themeToggle) return;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
}
updateThemeToggle();

themeToggle?.addEventListener("click", () => {
    const nextTheme = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("wave-theme", nextTheme);
    updateThemeToggle();
});

/* NAVBAR SEARCH */
function initNavbarSearch() {
    const toggle = document.querySelector(".navbar-search-toggle");
    const panel = document.querySelector("#navbar-search");
    const input = document.querySelector("#navbar-search-input");
    const form = document.querySelector("#navbar-search-form");
    if (!toggle || !panel || !input || !form) return;

    const routes = [
        { keywords: ["home", "homepage", "welcome"], destination: "#home" },
        { keywords: ["about", "about us", "company", "our story"], destination: "./about.html" },
        { keywords: ["service", "services", "it support", "technical support", "computer repair", "cyber cafe"], destination: "#services" },
        { keywords: ["networking", "network", "router", "routers", "switch", "switches", "wifi", "wi-fi", "connectivity"], destination: "#products" },
        { keywords: ["product", "products", "laptop", "laptops", "desktop", "desktops", "computer", "computers", "accessories", "ups", "gaming"], destination: "#products" },
        { keywords: ["technology focus", "wave focus", "cyber services", "technology solutions"], destination: "#wave-focus"},      
        { keywords: ["contact", "contacts", "quote", "reach us", "location"], destination: "#contact" }
    ];

    const normalize = value => value.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/\s+/g, " ");

    function close() {
        panel.classList.remove("is-open");
        panel.setAttribute("aria-hidden", "true");
        toggle.setAttribute("aria-expanded", "false");
        panel.inert = true;
        input.value = "";
        input.setCustomValidity("");
    }

    toggle.addEventListener("click", event => {
        event.stopPropagation();
        if (panel.classList.contains("is-open")) {
            close();
        } else {
            panel.classList.add("is-open");
            panel.setAttribute("aria-hidden", "false");
            toggle.setAttribute("aria-expanded", "true");
            panel.inert = false;
            window.setTimeout(() => input.focus(), 120);
        }
    });

    panel.addEventListener("click", event => event.stopPropagation());
    document.addEventListener("click", event => {
        if (!panel.contains(event.target) && !toggle.contains(event.target)) close();
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && panel.classList.contains("is-open")) {
            close();
            toggle.focus();
        }
    });

    form.addEventListener("submit", event => {
        event.preventDefault();
        const query = normalize(input.value);
        if (!query) {
            input.setCustomValidity("Please enter something to search.");
            input.reportValidity();
            return;
        }

        const route = routes.find(item => item.keywords.some(keyword => {
            const key = normalize(keyword);
            return query === key || query.includes(key) || key.includes(query);
        }));

        if (route) {
            close();
            window.location.href = route.destination;
            return;
        }

        const match = [...document.querySelectorAll("main h1, main h2, main h3, main [data-search], main .service-card, main .product-card")]
            .find(element => normalize(element.dataset.search || element.innerText || element.textContent || "").includes(query));

        const section = match?.closest("section[id], [id]");
        if (section?.id) {
            close();
            document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
            history.replaceState(null, "", `#${section.id}`);
        } else {
            input.setCustomValidity("No matching content found. Try another keyword.");
            input.reportValidity();
        }
    });

    input.addEventListener("input", () => input.setCustomValidity(""));
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    panel.inert = true;
}

/* SCROLL REVEAL */
function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
        elements.forEach(element => element.classList.add("is-visible"));
        return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
        });
    }, { threshold: 0.18, rootMargin: "0px 0px -8% 0px" });

    elements.forEach(element => observer.observe(element));
}

/* =====================================================
   WAVE SERVICES
   Interactive Category Tabs
===================================================== */

function initServicesTabs() {
    const servicesSection = document.querySelector(".wave-services");
    if (!servicesSection) return;
    const tabs = Array.from(
        servicesSection.querySelectorAll("[data-service-tab]")
    );

    const panels = Array.from(
        servicesSection.querySelectorAll("[data-service-panel]")
    );

    if (!tabs.length || !panels.length) return;

    /* =========================================
       ACTIVATE A SERVICE CATEGORY
    ========================================= */
    function activateTab(selectedTab, moveFocus = false) {
        const selectedCategory = selectedTab.dataset.serviceTab;
        // Update every category button
        tabs.forEach(tab => {
            const isActive = tab === selectedTab;
            tab.classList.toggle("is-active", isActive);
            tab.setAttribute(
                "aria-selected",
                String(isActive)
            );
            tab.setAttribute(
                "tabindex",
                isActive ? "0" : "-1"
            );
        });

        // Show the matching service panel
        panels.forEach(panel => {
            const isActive =
                panel.dataset.servicePanel === selectedCategory;

            panel.hidden = !isActive;
            panel.classList.toggle("is-active", isActive);
        });

        // Optional keyboard focus
        if (moveFocus) {
            selectedTab.focus();
        }
    }

    /* =========================================
       CLICK INTERACTION
    ========================================= */

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            activateTab(tab);
        });
    });

    /* =========================================
       KEYBOARD NAVIGATION
    ========================================= */

    tabs.forEach((tab, index) => {
        tab.addEventListener("keydown", event => {
            let nextIndex = index;
            switch (event.key) {
                case "ArrowRight":
                    nextIndex = (index + 1) % tabs.length;
                    break;
                case "ArrowLeft":
                    nextIndex = (index - 1 + tabs.length) % tabs.length;
                    break;
                case "Home":
                    nextIndex = 0;
                    break;
                case "End":
                    nextIndex = tabs.length - 1;
                    break;
                default:
                    return;
            }

            event.preventDefault();
            activateTab(tabs[nextIndex], true);
        });

    });

    /* =========================================
       INITIAL STATE
    ========================================= */
    const initialTab =
        tabs.find(tab => tab.getAttribute("aria-selected") === "true")
        || tabs[0];
    activateTab(initialTab);

}

/* INITIALIZE AFTER SECTION HTML HAS BEEN INSERTED */
initNavbarSearch();
initHeroSlider();
initScrollReveal();
initServicesTabs();
initProducts();
initWaveFocus();
initWhyChooseWave();
initFooter();

/* Newsletter markup is loaded here. No initNewsletter() is called because
   the current project does not import or define that function. */
console.info("WAVE Technology Hub initialized.");
