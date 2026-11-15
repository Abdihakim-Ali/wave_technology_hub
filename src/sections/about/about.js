import "../../css/main.css";
import "./about.css";

import navbarHtml from "../navbar/navbar.html?raw";
import footerHtml from "../footer/footer.html?raw";

import { initFooter } from "../footer/footer.js";

/* ==========================================
   01. LOAD SHARED COMPONENTS
========================================== */

function loadComponent(id, html) {
    const container = document.getElementById(id);

    if (!container) {
        console.error(`Component #${id} not found.`);
        return;
    }

    container.innerHTML = html;
}

loadComponent("navbar", navbarHtml);
loadComponent("footer-container", footerHtml);


/* ==========================================
   02. NAVIGATION LINKS
========================================== */

function updatePageNavigation() {
    const homepageLinks = [
        "#home",
        "#services",
        "#products",
        "#training",
        "#gaming",
        "#contact"
    ];

    document.querySelectorAll(".navbar a[href]").forEach((link) => {
        const href = link.getAttribute("href");

        if (homepageLinks.includes(href)) {
            link.setAttribute("href", `./index.html${href}`);
        }
    });
}

updatePageNavigation();


/* ==========================================
   03. SMOOTH SCROLLING
========================================== */

function initSmoothScrolling() {
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    document.addEventListener("click", (event) => {
        const link = event.target.closest('a[href^="#"]');

        if (!link) return;

        const href = link.getAttribute("href");

        if (!href || href === "#") return;

        const target = document.querySelector(href);

        if (!target) return;

        event.preventDefault();

        const header = document.querySelector(".header");

        const headerHeight = header
            ? header.getBoundingClientRect().height
            : 0;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerHeight -
            20;

        window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: prefersReducedMotion ? "instant" : "smooth"
        });

        if (history.replaceState) {
            history.replaceState(null, "", href);
        }
    });
}

initSmoothScrolling();


/* ==========================================
   04. THEME SYSTEM
========================================== */

const themeToggle = document.querySelector(".theme-toggle");

const systemPrefersLight = window.matchMedia(
    "(prefers-color-scheme: light)"
).matches;

let savedTheme = null;

try {
    savedTheme = localStorage.getItem("wave-theme");
} catch (error) {
    console.warn("Theme preference could not be accessed.", error);
}

const validSavedTheme = ["light", "dark"].includes(savedTheme)
    ? savedTheme
    : null;

const initialTheme =
    validSavedTheme || (systemPrefersLight ? "light" : "dark");

document.documentElement.setAttribute("data-theme", initialTheme);


function updateThemeToggle() {
    if (!themeToggle) return;

    const isLight =
        document.documentElement.getAttribute("data-theme") === "light";

    themeToggle.setAttribute("aria-pressed", String(isLight));

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );
}

updateThemeToggle();


function toggleTheme() {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme =
        currentTheme === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", newTheme);

    try {
        localStorage.setItem("wave-theme", newTheme);
    } catch (error) {
        console.warn("Theme preference could not be saved.", error);
    }

    updateThemeToggle();
}

themeToggle?.addEventListener("click", toggleTheme);


/* ==========================================
   05. SCROLL REVEAL
========================================== */

function initScrollReveal() {
    const elements = document.querySelectorAll(".reveal");

    if (!elements.length) return;

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        !("IntersectionObserver" in window) ||
        prefersReducedMotion
    ) {
        elements.forEach((element) => {
            element.classList.add("is-visible");
        });

        return;
    }

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -6% 0px"
        }
    );

    elements.forEach((element, index) => {
        element.style.setProperty(
            "--reveal-delay",
            `${Math.min(index % 4, 3) * 90}ms`
        );

        observer.observe(element);
    });
}


/* ==========================================
   06. ABOUT HERO TYPING ANIMATION
========================================== */

function initAboutTyping() {
    const typingElement = document.querySelector(
        ".about-typing-text"
    );

    if (!typingElement) return;

    const phrases = [
        "technology work for you.",
        "your ideas come to life.",
        "your world stay connected."
    ];

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
        typingElement.textContent = phrases[0];
        return;
    }

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let typingTimer = null;

    const typingSpeed = 65;
    const deletingSpeed = 35;
    const pauseDuration = 2000;
    const phraseChangeDelay = 450;

    function type() {
        if (document.hidden) {
            typingTimer = setTimeout(type, 500);
            return;
        }

        const currentPhrase = phrases[phraseIndex];

        if (!deleting) {
            characterIndex++;

            typingElement.textContent =
                currentPhrase.substring(0, characterIndex);

            if (characterIndex >= currentPhrase.length) {
                deleting = true;

                typingTimer = setTimeout(type, pauseDuration);
                return;
            }

            typingTimer = setTimeout(type, typingSpeed);
            return;
        }

        characterIndex--;

        typingElement.textContent =
            currentPhrase.substring(0, characterIndex);

        if (characterIndex <= 0) {
            deleting = false;

            phraseIndex =
                (phraseIndex + 1) % phrases.length;

            typingTimer = setTimeout(
                type,
                phraseChangeDelay
            );

            return;
        }

        typingTimer = setTimeout(type, deletingSpeed);
    }

    typingElement.textContent = "";

    type();

    window.addEventListener("pagehide", () => {
        if (typingTimer) {
            clearTimeout(typingTimer);
        }
    });
}


/* ==========================================
   07. INITIALIZE PAGE
========================================== */

function initAboutPage() {
    initScrollReveal();
    initAboutTyping();
    initFooter();

    console.log("🌊 WAVE About page initialized successfully.");
}

initAboutPage();