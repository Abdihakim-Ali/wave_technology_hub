import "./why-choose-wave.css";

/* ==========================================
   CONFIGURATION
========================================== */

const CONFIG = {
    sectionSelector: "#why-choose-wave",
    revealSelectors: [

        ".why-choose-wave__advantage-content",
        ".why-choose-wave__headquarters",

        /* Part 2 */
        ".why-choose-wave__future-intro",
        ".why-choose-wave__globe",
        ".why-choose-wave__theme"
    ],

    animationThreshold: 0.12,
    animationRootMargin: "0px 0px -45px 0px",
    staggerDelay: 100
};


/* ==========================================
   INITIALIZATION
========================================== */
export function initWhyChooseWave() {
    const section = document.querySelector(
        CONFIG.sectionSelector
    );
    if (!section) {
        console.error(
            "Wave: Why Choose Wave section was not found."
        );
        return;
    }

    /* Prevent duplicate initialization */
    if (section.dataset.initialized === "true") return;
    section.dataset.initialized = "true";

    /* Respect accessibility preferences */
    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        prefersReducedMotion ||
        !("IntersectionObserver" in window)
    ) {
        return;

    }

    initializeRevealAnimations(section);

    console.info(
        "Wave: Why Choose Wave initialized successfully."
    );

}

/* ==========================================
   SCROLL REVEAL ANIMATIONS
========================================== */

function initializeRevealAnimations(section) {
    const revealElements = section.querySelectorAll(
        CONFIG.revealSelectors.join(",")
    );

    if (!revealElements.length) return;

    /* Apply staggered animation delays */
    revealElements.forEach((element, index) => {
        element.style.setProperty(
            "--wave-reveal-delay",
            `${index * CONFIG.staggerDelay}ms`
        );

    });

    /* Enable animation styles */
    section.classList.add("wave-motion-ready");

    /* Observe elements entering the viewport */

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add(
                    "wave-is-visible"
                );

                currentObserver.unobserve(entry.target);

            });

        },

        {
            threshold: CONFIG.animationThreshold,
            rootMargin: CONFIG.animationRootMargin
        }

    );

    revealElements.forEach(element => {
        observer.observe(element);
    });

    /* Clean up observers when section is removed */
    const cleanupObserver = new MutationObserver(() => {
        if (!section.isConnected) {
            observer.disconnect();
            cleanupObserver.disconnect();
        }

    });

    cleanupObserver.observe(
        document.documentElement,
        {
            childList: true,
            subtree: true
        }
    );
}