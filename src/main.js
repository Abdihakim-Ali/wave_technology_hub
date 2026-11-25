import "./css/main.css";

import navbarHtml from "./sections/navbar/navbar.html?raw";
import heroHtml from "./sections/hero/hero.html?raw";
import servicesHtml from "./sections/services/services.html?raw";
import productsHtml from "./sections/products/products.html?raw";
import trainingHtml from "./sections/training/training.html?raw";
import whyChooseWaveHtml from "./sections/why-choose-wave/why-choose-wave.html?raw";
import footerHtml from "./sections/footer/footer.html?raw";

import { initProducts } from "./sections/products/products.js";
import { initTraining } from "./sections/training/training.js";
import { initWhyChooseWave } from "./sections/why-choose-wave/why-choose-wave.js";
import newsletterHtml from "./sections/newsletter/newsletter.html?raw";
import { initFooter } from "./sections/footer/footer.js";

/* ==========================================
   SECTION LOADER
========================================== */

function loadSection(id, html) {
    const container = document.getElementById(id);

    if (!container) {
        console.error(`Section container #${id} not found.`);
        return false;
    }

    container.innerHTML = html;

    return true;
}

/* ==========================================
   LOAD PAGE SECTIONS
========================================== */

loadSection("navbar", navbarHtml);
loadSection("hero", heroHtml);
loadSection("services", servicesHtml);
loadSection("products", productsHtml);
loadSection("training-section", trainingHtml);
loadSection("why-choose-wave", whyChooseWaveHtml);
loadSection("newsletter-container", newsletterHtml);
loadSection("footer-container", footerHtml);
/*
   All section HTML has now been inserted.

   Initialize section-specific interactions only
   after their HTML exists in the document.
*/

/* ==========================================
   THEME SYSTEM
========================================== */

const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("wave-theme");
const initialTheme =
    savedTheme === "light" || savedTheme === "dark"
        ? savedTheme
        : "light";

document.documentElement.setAttribute(
    "data-theme",
    initialTheme
);

/* ==========================================
   THEME TOGGLE
========================================== */

if (themeToggle) {
    const updateToggle = () => {
        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const isLight = currentTheme === "light";

        themeToggle.setAttribute(
            "aria-pressed",
            String(isLight)
        );

        themeToggle.setAttribute(
            "aria-label",
            isLight
                ? "Switch to dark mode"
                : "Switch to light mode"
        );
    };

    updateToggle();

    themeToggle.addEventListener("click", () => {
        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme =
            currentTheme === "light" ? "dark" : "light";

        document.documentElement.setAttribute(
            "data-theme",
            newTheme
        );

        localStorage.setItem("wave-theme", newTheme);

        updateToggle();
    });
}

/* ==========================================
   WAVE TECHNOLOGY HUB
   NAVBAR SEARCH SYSTEM
========================================== */

function initNavbarSearch() {

    const searchToggle = document.querySelector(".navbar-search-toggle");
    const searchPanel = document.querySelector("#navbar-search");
    const searchInput = document.querySelector("#navbar-search-input");
    const searchForm = document.querySelector("#navbar-search-form");
    // Make sure all required elements exist
    if (!searchToggle || !searchPanel || !searchInput || !searchForm) {
        console.warn("Navbar search elements not found.");
        return;
    }

    /* ==========================================
       SEARCH CONFIGURATION
    ========================================== */

    const searchRoutes = [
        {
            keywords: ["home", "homepage", "main page", "welcome"],
            destination: "#home"
        },
        {
            keywords: ["about", "about us", "company", "our story", "who we are"],
            destination: "./about.html"
        },
        {
            keywords: [
                "service",
                "services",
                "it support",
                "technical support",
                "computer repair",
                "cyber cafe"
            ],
            destination: "#services"
        },
        {
            keywords: [
                "networking",
                "network",
                "router",
                "routers",
                "switch",
                "switches",
                "wifi",
                "wi-fi",
                "connectivity"
            ],
            destination: "#products"
        },
        {
            keywords: [
                "product",
                "products",
                "laptop",
                "laptops",
                "desktop",
                "desktops",
                "computer",
                "computers",
                "accessories",
                "ups",
                "gaming"
            ],
            destination: "#products"
        },
        {
            keywords: [
                "training",
                "course",
                "courses",
                "learning",
                "classes",
                "education"
            ],
            destination: "#training-section"
        },
        {
            keywords: [
                "contact",
                "contacts",
                "get a quote",
                "quote",
                "reach us",
                "location"
            ],
            destination: "#contact"
        }
    ];

    /* ==========================================
       OPEN SEARCH
    ========================================== */
    function openSearch() {
        searchPanel.classList.add("is-open");
        searchPanel.setAttribute("aria-hidden", "false");
        searchToggle.setAttribute("aria-expanded", "true");
        searchPanel.inert = false;
        setTimeout(() => {
            searchInput.focus();
        }, 150);
    }

    /* ==========================================
       CLOSE SEARCH
    ========================================== */

    function closeSearch() {
        if (!searchPanel.classList.contains("is-open")) {
            return;
        }
        searchPanel.classList.remove("is-open");
        searchPanel.setAttribute("aria-hidden", "true");
        searchToggle.setAttribute("aria-expanded", "false");
        searchPanel.inert = true;
        searchInput.value = "";
        searchInput.setCustomValidity("");
    }

    /* ==========================================
       SEARCH ICON TOGGLE
    ========================================== */
    searchToggle.addEventListener("click", (event) => {
        event.stopPropagation();
        if (searchPanel.classList.contains("is-open")) {
            closeSearch();
        } else {
            openSearch();
        }
    });

    /* ==========================================
       PREVENT PANEL CLICK FROM CLOSING SEARCH
    ========================================== */
    searchPanel.addEventListener("click", (event) => {
        event.stopPropagation();
    });

    /* ==========================================
       CLOSE WHEN CLICKING OUTSIDE
    ========================================== */

    document.addEventListener("click", (event) => {
        if (!searchPanel.contains(event.target) &&
            !searchToggle.contains(event.target)) {
            closeSearch();
        }

    });

    /* ==========================================
       CLOSE WITH ESCAPE KEY
    ========================================== */

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            searchPanel.classList.contains("is-open")
        ) {
            closeSearch();
            searchToggle.focus();

        }

    });

    /* ==========================================
       NORMALIZE SEARCH TEXT
    ========================================== */

    function normalizeText(text) {
        return text
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, "")
            .replace(/\s+/g, " ");

    }

    /* ==========================================
       FIND SEARCH DESTINATION
    ========================================== */

    function findDestination(query) {
        const normalizedQuery = normalizeText(query);
        // 1. Check predefined navigation routes
        for (const route of searchRoutes) {
            const matched = route.keywords.some(keyword => {
                const normalizedKeyword = normalizeText(keyword);
                return normalizedQuery === normalizedKeyword ||
                    normalizedKeyword.includes(normalizedQuery) ||
                    normalizedQuery.includes(normalizedKeyword);

            });
            if (matched) {
                return route.destination;
            }
        }

        // 2. Search actual website content
        const searchableElements = document.querySelectorAll(
            "main h1, main h2, main h3, main h4, main [data-search], main .service-card, main .product-card"
        );

        for (const element of searchableElements) {

            const searchableText = normalizeText(
                element.dataset.search ||
                element.innerText ||
                element.textContent ||
                ""
            );
            if (!searchableText.includes(normalizedQuery)) {
                continue;
            }
            const section = element.closest("section[id], [id]");
            if (section && section.id) {
                return `#${section.id}`;
            }

        }
        return null;
    }

    /* ==========================================
       HANDLE SEARCH SUBMISSION
    ========================================== */

    searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const query = searchInput.value.trim();
        if (!query) {
            searchInput.setCustomValidity("Please enter something to search.");
            searchInput.reportValidity();
            return;
        }

        searchInput.setCustomValidity("");
        const destination = findDestination(query);
        if (destination) {
            closeSearch();
            window.location.href = destination;
        } else {
            searchInput.setCustomValidity(
                "No matching content found. Try another keyword."
            );
            searchInput.reportValidity();
        }
    });

    /* ==========================================
       CLEAR ERROR WHILE TYPING
    ========================================== */
    searchInput.addEventListener("input", () => {
        searchInput.setCustomValidity("");
    });

    /* ==========================================
       INITIAL SEARCH STATE
    ========================================= */
    searchPanel.classList.remove("is-open");
    searchPanel.setAttribute("aria-hidden", "true");
    searchToggle.setAttribute("aria-expanded", "false");
    searchPanel.inert = true;
    console.log("WAVE Navbar Search initialized.");

}

/* ==========================================
   INITIALIZE NAVBAR SEARCH
========================================== */

initNavbarSearch();

/* ==========================================
   SCROLL REVEAL
========================================== */

function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");

    if (!revealElements.length) return;

    // Show everything if IntersectionObserver is unsupported.
    if (!("IntersectionObserver" in window)) {
        revealElements.forEach((element) => {
            element.classList.add("is-visible");
        });

        return;
    }

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                // Reveal each element only once.
                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.18,
            rootMargin: "0px 0px -8% 0px",
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
}

/* ==========================================
   SERVICES EXPANSION
========================================== */

function initServicesExpansion() {
    const serviceCards =
        document.querySelectorAll(".service-card");

    if (!serviceCards.length) return;

    let activeCard = null;

    /* --------------------------------------
       CLOSE ONE SERVICE
    -------------------------------------- */

    function closeService(card) {
        if (!card) return;

        const trigger =
            card.querySelector(".service-card-main");

        const details =
            card.querySelector(".service-card-details");

        card.classList.remove("is-open");

        if (trigger) {
            trigger.setAttribute("aria-expanded", "false");
        }

        if (details) {
            details.setAttribute("aria-hidden", "true");
        }

        if (activeCard === card) {
            activeCard = null;
        }
    }

    /* --------------------------------------
       OPEN ONE SERVICE
    -------------------------------------- */

    function openService(card) {
        const trigger =
            card.querySelector(".service-card-main");

        const details =
            card.querySelector(".service-card-details");

        if (!trigger || !details) return;

        // Close every other card.
        serviceCards.forEach((otherCard) => {
            if (otherCard !== card) {
                closeService(otherCard);
            }
        });

        // Open selected card.
        card.classList.add("is-open");

        trigger.setAttribute("aria-expanded", "true");
        details.setAttribute("aria-hidden", "false");

        activeCard = card;

        // Bring the opened card into a comfortable position.
        setTimeout(() => {
            const top =
                card.getBoundingClientRect().top +
                window.scrollY -
                100;

            window.scrollTo({
                top,
                behavior: "smooth",
            });
        }, 180);
    }

    /* --------------------------------------
       CARD EVENTS
    -------------------------------------- */

    serviceCards.forEach((card) => {
        const trigger =
            card.querySelector(".service-card-main");

        if (!trigger) return;

        trigger.addEventListener("click", () => {
            const isOpen = card.classList.contains("is-open");

            if (isOpen) {
                closeService(card);
            } else {
                openService(card);
            }
        });

        /*
           Native buttons already support Enter and Space.
           The click handler above handles their activation.
        */
    });

    /* --------------------------------------
       ESCAPE KEY
    -------------------------------------- */

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && activeCard) {
            closeService(activeCard);
        }
    });
}

/* ==========================================
   INITIALIZE APPLICATION
========================================== */

initScrollReveal();

initServicesExpansion();

initProducts();

initTraining();

initWhyChooseWave();

initNewsletter();

initFooter();

console.log("🌊 Wave Technology Hub initialized.");