export function initProducts() {
    const productsSection = document.querySelector(".products");
    if (!productsSection) return;

    // Prevent duplicate initialization
    if (productsSection.dataset.productsInitialized === "true") {
        return;
    }

    productsSection.dataset.productsInitialized = "true";

    // ======================================
    // PRODUCT IMAGE HANDLING
    // ======================================

    const images = productsSection.querySelectorAll(
        ".product-image img"
    );

    images.forEach((image) => {
        const handleImageError = () => {
            const container = image.closest(".product-image");
            if (!container) return;
            container.classList.add("product-image-missing");
            image.hidden = true;
        };

        image.addEventListener("error", handleImageError, {
            once: true
        });

        // Handle images that failed before initialization
        if (image.complete && image.naturalWidth === 0) {
            handleImageError();
        }
    });


    // ======================================
    // PRODUCT CARD INTERACTIONS
    // ======================================

    const cards = productsSection.querySelectorAll(".product-card");
    cards.forEach((card) => {
        card.addEventListener("mouseenter", () => {
            card.classList.add("is-hovered");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("is-hovered");
        });

    });

}