/* =========================================
   WAVE FOCUS
   WAVE TECHNOLOGY HUB
========================================= */

export function initWaveFocus() {
    const section = document.querySelector(".wave-focus");
    if (!section) return;

    /* =========================================
       PREVENT DUPLICATE INITIALIZATION
    ======================================== */
    if (section.dataset.waveFocusInitialized === "true") {
        return;
    }
    section.dataset.waveFocusInitialized = "true";

    /* =========================================
       BACKGROUND IMAGE VALIDATION
    ========================================= */

    const backgroundImage = section.querySelector(
        ".wave-focus-background-image"
    );
    if (backgroundImage) {
        const checkImage = () => {
            if (backgroundImage.naturalWidth === 0) {
                console.warn(
                    "Wave Focus: Background image could not be loaded. Check ./images/focus/theme.jpg."
                );
            }
        };
        backgroundImage.addEventListener("error", checkImage, {
            once: true
        });
        if (backgroundImage.complete) {
            checkImage();
        }

    }

    /* =========================================
       INITIALIZATION COMPLETE
    ========================================= */
    console.info("Wave Focus initialized.");

}