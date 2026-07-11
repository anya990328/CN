(function () {
  "use strict";

  const STORAGE_KEY = "portfolio-theme";
  const ANNOUNCEMENT_KEY = "portfolio-announcement-dismissed";
  const header = document.querySelector(".site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navClose = document.getElementById("nav-close");
  const siteNav = document.getElementById("site-nav");
  const themeToggle = document.getElementById("theme-toggle");
  const announcementBar = document.getElementById("announcement-bar");
  const announcementClose = document.getElementById("announcement-close");
  const carouselTrack = document.getElementById("carousel-track");
  const carouselPrev = document.getElementById("carousel-prev");
  const carouselNext = document.getElementById("carousel-next");
  const yearEl = document.getElementById("year");

  function getStoredTheme() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch {
      return null;
    }
  }

  function setStoredTheme(value) {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
  }

  function getPreferredTheme() {
    return "light";
  }

  function applyTheme(theme) {
    const root = document.documentElement;
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "切換為淺色主題" : "切換為深色主題"
      );
    }
  }

  function initTheme() {
    const stored = getStoredTheme();
    const theme = stored === "light" || stored === "dark" ? stored : getPreferredTheme();
    applyTheme(theme);
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    applyTheme(next);
    setStoredTheme(next);
  }

  function closeNav() {
    if (!header || !navToggle) return;
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "開啟選單");
    document.body.classList.remove("nav-open");
  }

  function openNav() {
    if (!header || !navToggle) return;
    header.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "關閉選單");
    document.body.classList.add("nav-open");
  }

  function toggleNav() {
    if (!header || !navToggle) return;
    if (header.classList.contains("is-open")) {
      closeNav();
    } else {
      openNav();
    }
  }

  function initNavToggle() {
    if (!navToggle || !header) return;
    navToggle.addEventListener("click", toggleNav);

    if (navClose) {
      navClose.addEventListener("click", closeNav);
    }

    if (siteNav) {
      siteNav.addEventListener("click", function (e) {
        if (e.target === siteNav) closeNav();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
  }

  function initAnnouncement() {
    if (!announcementBar) return;

    try {
      if (sessionStorage.getItem(ANNOUNCEMENT_KEY) === "1") {
        announcementBar.classList.add("is-hidden");
        return;
      }
    } catch {
      /* ignore */
    }

    if (!announcementClose) return;

    announcementClose.addEventListener("click", function () {
      announcementBar.classList.add("is-hidden");
      try {
        sessionStorage.setItem(ANNOUNCEMENT_KEY, "1");
      } catch {
        /* ignore */
      }
    });
  }

  function getCarouselStep() {
    if (!carouselTrack) return 0;
    const card = carouselTrack.querySelector(".showcase-card");
    if (!card) return carouselTrack.clientWidth;
    const styles = getComputedStyle(carouselTrack);
    const gap = parseFloat(styles.columnGap || styles.gap || "0");
    return card.offsetWidth + gap;
  }

  function initCarousel() {
    if (!carouselTrack) return;

    function scrollByStep(direction) {
      carouselTrack.scrollBy({
        left: direction * getCarouselStep(),
        behavior: "smooth",
      });
    }

    if (carouselPrev) {
      carouselPrev.addEventListener("click", function () {
        scrollByStep(-1);
      });
    }

    if (carouselNext) {
      carouselNext.addEventListener("click", function () {
        scrollByStep(1);
      });
    }
  }

  function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]:not(.skip-link)');
    links.forEach(function (anchor) {
      anchor.addEventListener("click", function (e) {
        const id = anchor.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        closeNav();
        if (history.replaceState) {
          history.replaceState(null, "", id);
        }
      });
    });
  }

  function initReveal() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initYear() {
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    if (themeToggle) {
      themeToggle.addEventListener("click", toggleTheme);
    }
    initAnnouncement();
    initNavToggle();
    initCarousel();
    initSmoothScroll();
    initReveal();
    initYear();
  });
})();
