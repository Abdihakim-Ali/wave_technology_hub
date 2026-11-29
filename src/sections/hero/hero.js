/* =========================================================
   WAVE HERO SLIDER
   Autoplay, controls, keyboard, swipe and reduced-motion support
========================================================= */

export function initHeroSlider() {
  const root = document.querySelector("[data-hero-slider]");
  if (!root) return;

  const slides = [...root.querySelectorAll("[data-hero-slide]")];
  const dots = [...document.querySelectorAll("[data-hero-dot]")];
  const previous = document.querySelector("[data-hero-prev]");
  const next = document.querySelector("[data-hero-next]");
  const progress = document.querySelector("[data-hero-progress]");

  if (slides.length < 2) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // SLIDESHOW TIMING
  const interval = 7200;

  let current = Math.max(
    0,
    slides.findIndex(slide => slide.classList.contains("is-active"))
  );

  let timer = null;
  let touchStartX = 0;
  let touchStartY = 0;
  let paused = false;

  /* =========================================================
     PROGRESS INDICATOR
  ========================================================= */

  function restartProgress() {
    if (!progress) return;
    progress.classList.remove("is-running");
    void progress.offsetWidth;
    if (!paused && !reducedMotion.matches) {
      progress.classList.add("is-running");
    }
  }

  /* =========================================================
     DISPLAY SLIDE
  ========================================================= */

  function render(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      slide.inert = !active;
    });

    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-pressed", String(active));
    });

    restartProgress();
  }

  /* =========================================================
     AUTOPLAY CONTROLS
  ========================================================= */

  function stop() {
    window.clearInterval(timer);
    timer = null;
  }

  function start() {
    stop();
    if (paused || reducedMotion.matches || document.hidden) {
      return;
    }

    timer = window.setInterval(() => {
      render(current + 1);
    }, interval);
    restartProgress();
  }

  function goTo(index) {
    render(index);
    start();
  }

  /* =========================================================
     PREVIOUS / NEXT CONTROLS
  ========================================================= */

  previous?.addEventListener("click", () => {
    goTo(current - 1);
  });

  next?.addEventListener("click", () => {
    goTo(current + 1);
  });

  /* =========================================================
     DOT NAVIGATION
  ========================================================= */

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      goTo(i);
    });
  });

  /* =========================================================
     PAUSE ON HOVER
  ========================================================= */

  root.addEventListener("mouseenter", () => {
    paused = true;
    stop();
    restartProgress();
  });

  root.addEventListener("mouseleave", () => {
    paused = false;
    start();
  });

  /* =========================================================
     PAUSE WHEN FOCUSED
  ========================================================= */

  root.addEventListener("focusin", () => {
    paused = true;
    stop();
    restartProgress();
  });

  root.addEventListener("focusout", event => {
    if (!root.contains(event.relatedTarget)) {
      paused = false;
      start();
    }
  });

  /* =========================================================
     KEYBOARD NAVIGATION
  ========================================================= */

  root.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(current - 1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(current + 1);
    }
  });

  /* =========================================================
     TOUCH / SWIPE SUPPORT
  ========================================================= */

  root.addEventListener("touchstart", event => {
    const touch = event.changedTouches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
    stop();
  }, { passive: true });

  root.addEventListener("touchend", event => {
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStartX;
    const dy = touch.clientY - touchStartY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      render(current + (dx < 0 ? 1 : -1));
    }

    start();
  }, { passive: true });

  /* =========================================================
     PAGE VISIBILITY
  ========================================================= */

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  /* =========================================================
     REDUCED MOTION
  ========================================================= */

  reducedMotion.addEventListener?.("change", start);

  /* =========================================================
     INITIALIZE SLIDER
  ========================================================= */

  render(current);
  start();

  console.info("WAVE hero slider initialized.");
}