/* =========================================
   WAVE TECHNOLOGY HUB
   NEWSLETTER FUNCTIONALITY
========================================= */

export function initNewsletter() {

    const form = document.querySelector("#newsletter-form");

    if (!form) return;

    const emailInput = form.querySelector("#newsletter-email");
    const submitButton = form.querySelector(".wave-newsletter__button");

    if (!emailInput || !submitButton) return;

    // Prevent duplicate event listeners
    if (form.dataset.initialized === "true") return;

    form.dataset.initialized = "true";

    // Create feedback element
    let statusMessage = form.querySelector(".wave-newsletter__status");

    if (!statusMessage) {

        statusMessage = document.createElement("p");

        statusMessage.className = "wave-newsletter__status";

        statusMessage.setAttribute("role", "status");
        statusMessage.setAttribute("aria-live", "polite");

        form.appendChild(statusMessage);
    }

    // Handle newsletter submission
    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        const email = emailInput.value.trim();

        // Validate email
        if (!emailInput.checkValidity() || !email) {

            emailInput.reportValidity();
            return;
        }

        // Newsletter service is not connected yet
        statusMessage.textContent =
            "Our newsletter signup is being set up. Please check back soon.";

        statusMessage.classList.add("is-visible");

    });

}