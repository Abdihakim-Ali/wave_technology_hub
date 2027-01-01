import "./why-choose-wave.css";

/* ==========================================
   CONFIGURATION
========================================== */

const CONFIG = {
    advantageSelector: "#why-choose-wave",
    futureSelector: ".why-choose-wave__future",

    /* Each group gets its own stagger sequence. */
    revealGroups: {
        advantage: [
            {
                selector: ".why-choose-wave__header",
                stagger: 0
            },
            {
                selector: ".why-choose-wave__principle",
                stagger: 100
            },
            {
                selector: ".why-choose-wave__headquarters-caption",
                stagger: 120
            }
        ],

        future: [
            {
                selector: ".why-choose-wave__future-intro",
                stagger: 0
            },
            {
                selector: ".why-choose-wave__globe",
                stagger: 120
            },
            {
                selector: ".why-choose-wave__theme",
                stagger: 110
            }
        ]
    },

    animationThreshold: 0.12,
    animationRootMargin: "0px 0px -45px 0px"
};


/* ==========================================
   INITIALIZATION
========================================== */

export function initWhyChooseWave() {
    const advantageSection = document.querySelector(
        CONFIG.advantageSelector
    );

    const futureSection = document.querySelector(
        CONFIG.futureSelector
    );

    if (!advantageSection && !futureSection) {
        console.error(
            "Wave: Why Choose Wave sections were not found."
        );
        return;
    }

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* Keep all content visible when motion is disabled or unsupported. */
    if (
        prefersReducedMotion ||
        !("IntersectionObserver" in window)
    ) {
        return;
    }

    /* Initialize Part 1. */
    if (advantageSection) {
        initializeRevealAnimations(
            advantageSection,
            CONFIG.revealGroups.advantage
        );
    }

    /* Initialize Part 2 independently. */
    if (futureSection) {
        initializeRevealAnimations(
            futureSection,
            CONFIG.revealGroups.future
        );
    }

    console.info(
        "Wave: Why Choose Wave reveal animations initialized."
    );
}


/* ==========================================
   SCROLL REVEAL ANIMATIONS
========================================== */

function initializeRevealAnimations(root, groups) {
    /* Prevent duplicate initialization of each section. */
    if (root.dataset.revealInitialized === "true") {
        return;
    }

    const revealElements = [];

    groups.forEach(group => {
        const elements = root.querySelectorAll(
            group.selector
        );

        elements.forEach((element, index) => {
            element.classList.add("wave-reveal-item");

            element.classList.remove(
                "wave-is-visible"
            );

            element.style.setProperty(
                "--wave-reveal-delay",
                `${index * group.stagger}ms`
            );

            revealElements.push(element);
        });
    });

    if (!revealElements.length) {
        return;
    }

    /* Enable animation styles after preparing the elements. */
    root.classList.add("wave-motion-ready");

    root.dataset.revealInitialized = "true";

    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                }

                entry.target.classList.add(
                    "wave-is-visible"
                );

                /* Animate each element only once. */
                currentObserver.unobserve(entry.target);
            });
        },
        {
            threshold: CONFIG.animationThreshold,
            rootMargin: CONFIG.animationRootMargin
        }
    );

    /* Observe all prepared elements. */
    revealElements.forEach(element => {
        observer.observe(element);
    });
}