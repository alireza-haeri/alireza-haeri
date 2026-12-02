(() => {
  "use strict";

  const root = document.documentElement;
  const isEnglish = root.lang === "en";

  // A short branded intro on the first page view of a session.
  // It never waits longer than the real load event's safety timeout.
  const loader = document.querySelector("[data-site-loader]");
  let loaderFinished = false;

  const revealSite = () => {
    if (loaderFinished) return;
    loaderFinished = true;
    root.classList.add("is-ready");

    if (loader && root.classList.contains("is-loading")) {
      loader.removeAttribute("aria-live");
      try {
        sessionStorage.setItem("ah-loader-seen", "1");
      } catch (_) {
        // Storage is optional; the loader still closes normally.
      }
      loader.classList.add("is-leaving");
      window.setTimeout(() => {
        root.classList.remove("is-loading");
        window.setTimeout(() => loader.remove(), 420);
      }, 440);
    } else {
      root.classList.remove("is-loading");
      if (loader) loader.remove();
    }
  };

  if (root.classList.contains("is-loading") && loader) {
    loader.classList.add("is-skippable");
    const skipButton = loader.querySelector("[data-loader-skip]");
    if (skipButton) skipButton.addEventListener("click", revealSite);

    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
    });
    // Keep the entrance short: it never holds the page back beyond the real load.
    const minimumIntro = new Promise((resolve) => window.setTimeout(resolve, 720));
    const safetyTimeout = new Promise((resolve) => window.setTimeout(resolve, 3500));
    Promise.race([Promise.all([pageLoaded, minimumIntro]), safetyTimeout]).then(revealSite);
  } else {
    revealSite();
  }

  // Header elevation
  const header = document.querySelector(".site-header");
  const updateHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Theme
  const themeButton = document.querySelector("[data-theme-toggle]");
  const themeMeta = document.querySelector('meta[name="theme-color"][data-dynamic-theme]');

  const syncThemeUI = () => {
    const dark = root.dataset.theme === "dark";
    if (themeButton) {
      const label = isEnglish
        ? dark ? "Switch to light theme" : "Switch to dark theme"
        : dark ? "تغییر به حالت روشن" : "تغییر به حالت تیره";
      themeButton.setAttribute("aria-label", label);
      themeButton.setAttribute("title", label);
      themeButton.setAttribute("aria-pressed", String(dark));
    }
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#123039" : "#f0fbfc");
  };

  syncThemeUI();

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("ah-theme", next);
      } catch (_) {
        // The theme still works when storage is unavailable.
      }
      syncThemeUI();
    });
  }

  // Mobile navigation
  const menuButton = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-navigation]");

  const closeMenu = () => {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  };

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      navigation.classList.toggle("is-open", !open);
      document.body.classList.toggle("nav-open", !open);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (!navigation.classList.contains("is-open")) return;
      if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  // Reveal content once; all content remains visible if JavaScript is unavailable.
  const revealItems = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    root.classList.add("reveal-ready");
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  // Keep the copyright current without any external request.
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
})();