/* =========================================================
   MOHIT GUPTA — PORTFOLIO SCRIPT
   Table of contents:
   1.  Utilities
   2.  Theme Toggle (Dark / Light)
   3.  Mobile Navigation Menu
   4.  Sticky Navbar on Scroll
   5.  Smooth Scrolling for Nav Links
   6.  Active Navigation Highlighting
   7.  Scroll Reveal Animations (Intersection Observer)
   8.  Animated Counters
   9.  Skill Meter Fill Animation
   10. Typing Animation (Hero Role)
   11. Testimonial Slider
   12. Project Filter
   13. Back To Top Button
   14. Contact Form Validation
   15. Footer Year
   ========================================================= */

(function () {
  "use strict";

  /* =========================================================
     1. UTILITIES
     ========================================================= */
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;


  /* =========================================================
     2. THEME TOGGLE (DARK / LIGHT)
     ========================================================= */
  function initThemeToggle() {
    const root = document.documentElement;
    const toggleBtn = $("#themeToggle");
    const STORAGE_KEY = "mohitgupta-theme";

    let storedTheme = null;
    try {
      storedTheme = localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      storedTheme = null;
    }

    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    const initialTheme = storedTheme || (prefersLight ? "light" : "dark");
    root.setAttribute("data-theme", initialTheme);
    updateToggleLabel(initialTheme);

    toggleBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      updateToggleLabel(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (err) {
        /* storage unavailable — theme still applies for this session */
      }
    });

    function updateToggleLabel(theme) {
      const goingTo = theme === "dark" ? "light" : "dark";
      toggleBtn.setAttribute("aria-label", `Switch to ${goingTo} theme`);
      toggleBtn.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    }
  }


  /* =========================================================
     3. MOBILE NAVIGATION MENU
     ========================================================= */
  function initMobileNav() {
    const hamburger = $("#hamburger");
    const navLinks = $("#navLinks");
    const links = $$(".nav-link", navLinks);

    function closeMenu() {
      hamburger.classList.remove("is-open");
      navLinks.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Open menu");
    }

    function openMenu() {
      hamburger.classList.add("is-open");
      navLinks.classList.add("is-open");
      hamburger.setAttribute("aria-expanded", "true");
      hamburger.setAttribute("aria-label", "Close menu");
    }

    hamburger.addEventListener("click", () => {
      const isOpen = navLinks.classList.contains("is-open");
      isOpen ? closeMenu() : openMenu();
    });

    links.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    document.addEventListener("click", (e) => {
      const clickedInsideNav = navLinks.contains(e.target) || hamburger.contains(e.target);
      if (!clickedInsideNav && navLinks.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }


  /* =========================================================
     4. STICKY NAVBAR ON SCROLL
     ========================================================= */
  function initStickyHeader() {
    const header = $("#header");

    function onScroll() {
      if (window.scrollY > 24) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }


  /* =========================================================
     5. SMOOTH SCROLLING FOR NAV LINKS
     ========================================================= */
  function initSmoothScroll() {
    const anchors = $$('a[href^="#"]').filter((a) => a.getAttribute("href").length > 1);

    anchors.forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const targetId = anchor.getAttribute("href").slice(1);
        const target = document.getElementById(targetId);
        if (!target) return;

        e.preventDefault();
        const headerOffset = 84;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;

        window.scrollTo({
          top: targetTop,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });

        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    });
  }


  /* =========================================================
     6. ACTIVE NAVIGATION HIGHLIGHTING
     ========================================================= */
  function initActiveNavTracking() {
    const sections = $$("main section[id]");
    const navLinks = $$(".nav-link");

    if (!sections.length) return;

    const linkFor = (id) => navLinks.find((link) => link.getAttribute("href") === `#${id}`);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => link.classList.remove("is-active"));
            const activeLink = linkFor(entry.target.id);
            if (activeLink) activeLink.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }


  /* =========================================================
     7. SCROLL REVEAL ANIMATIONS
     ========================================================= */
  function initScrollReveal() {
    const revealEls = $$(".reveal");
    if (!revealEls.length) return;

    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("is-revealed");
            }, index * 60);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }


  /* =========================================================
     8. ANIMATED COUNTERS
     ========================================================= */
  function initCounters() {
    const counters = $$(".counter");
    if (!counters.length) return;

    function animateCounter(el) {
      const target = parseInt(el.getAttribute("data-target"), 10) || 0;
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 1600;
      const start = performance.now();

      if (prefersReducedMotion) {
        el.textContent = target + suffix;
        return;
      }

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(eased * target);
        el.textContent = value + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );

    counters.forEach((counter) => observer.observe(counter));
  }


  /* =========================================================
     9. SKILL METER FILL ANIMATION
     ========================================================= */
  function initSkillMeters() {
    const meters = $$(".skill-meter__fill");
    if (!meters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const fill = entry.target;
            const width = fill.getAttribute("data-width") || "0";
            fill.style.width = width + "%";
            observer.unobserve(fill);
          }
        });
      },
      { threshold: 0.4 }
    );

    meters.forEach((meter) => observer.observe(meter));
  }


  /* =========================================================
     10. TYPING ANIMATION (HERO ROLE)
     ========================================================= */
  function initTypingAnimation() {
    const typingEl = $("#typingText");
    const srSource = $("#typingSr");
    if (!typingEl || !srSource) return;

    const roles = srSource.textContent
      .split(",")
      .map((role) => role.trim())
      .filter(Boolean);

    if (prefersReducedMotion) {
      typingEl.textContent = roles[0] || "";
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const TYPE_SPEED = 60;
    const DELETE_SPEED = 32;
    const PAUSE_AFTER_TYPE = 1600;
    const PAUSE_AFTER_DELETE = 300;

    function tick() {
      const currentRole = roles[roleIndex % roles.length];

      if (!isDeleting) {
        charIndex++;
        typingEl.textContent = currentRole.slice(0, charIndex);

        if (charIndex === currentRole.length) {
          isDeleting = true;
          setTimeout(tick, PAUSE_AFTER_TYPE);
          return;
        }
        setTimeout(tick, TYPE_SPEED);
      } else {
        charIndex--;
        typingEl.textContent = currentRole.slice(0, charIndex);

        if (charIndex === 0) {
          isDeleting = false;
          roleIndex++;
          setTimeout(tick, PAUSE_AFTER_DELETE);
          return;
        }
        setTimeout(tick, DELETE_SPEED);
      }
    }

    tick();
  }


  /* =========================================================
     11. TESTIMONIAL SLIDER
     ========================================================= */
  function initTestimonialSlider() {
    const track = $("#testimonialTrack");
    const slides = $$(".testimonial-slide", track);
    const dotsContainer = $("#testimonialDots");
    const prevBtn = $("#prevSlide");
    const nextBtn = $("#nextSlide");

    if (!track || !slides.length) return;

    let currentIndex = 0;
    let autoplayId = null;
    const AUTOPLAY_DELAY = 6000;

    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Go to testimonial ${index + 1}`);
      if (index === 0) dot.classList.add("is-active");
      dot.addEventListener("click", () => goToSlide(index, true));
      dotsContainer.appendChild(dot);
    });

    const dots = $$("button", dotsContainer);

    function goToSlide(index, userInitiated) {
      currentIndex = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, i) => dot.classList.toggle("is-active", i === currentIndex));
      if (userInitiated) restartAutoplay();
    }

    function nextSlide() {
      goToSlide(currentIndex + 1, false);
    }

    function startAutoplay() {
      if (prefersReducedMotion) return;
      autoplayId = setInterval(nextSlide, AUTOPLAY_DELAY);
    }

    function restartAutoplay() {
      clearInterval(autoplayId);
      startAutoplay();
    }

    prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1, true));
    nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1, true));

    track.addEventListener("mouseenter", () => clearInterval(autoplayId));
    track.addEventListener("mouseleave", startAutoplay);

    // basic swipe support
    let touchStartX = 0;
    track.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener("touchend", (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const delta = touchEndX - touchStartX;
      if (Math.abs(delta) > 40) {
        delta < 0 ? goToSlide(currentIndex + 1, true) : goToSlide(currentIndex - 1, true);
      }
    }, { passive: true });

    startAutoplay();
  }


  /* =========================================================
     12. PROJECT FILTER
     ========================================================= */
  function initProjectFilter() {
    const filterBtns = $$(".filter-btn");
    const projectCards = $$(".project-card", $("#projectGrid"));

    if (!filterBtns.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        filterBtns.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");

        projectCards.forEach((card) => {
          const matches = filter === "all" || card.getAttribute("data-category") === filter;
          card.classList.toggle("is-hidden", !matches);
        });
      });
    });
  }


  /* =========================================================
     13. BACK TO TOP BUTTON
     ========================================================= */
  function initBackToTop() {
    const btn = $("#backToTop");

    function onScroll() {
      if (window.scrollY > 500) {
        btn.classList.add("is-visible");
      } else {
        btn.classList.remove("is-visible");
      }
    }

    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }


  /* =========================================================
     14. CONTACT FORM VALIDATION
     ========================================================= */
  function initContactForm() {
    const form = $("#contactForm");
    if (!form) return;

    const status = $("#formStatus");

    const validators = {
      name: (value) => (value.trim().length >= 2 ? "" : "Please enter your full name."),
      email: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? "" : "Please enter a valid email address.",
      message: (value) => (value.trim().length >= 10 ? "" : "Tell me a little more about the project (10+ characters)."),
    };

    function setFieldError(field, message) {
      const wrapper = field.closest(".form-field");
      const errorEl = document.getElementById(`${field.id}Error`);
      if (message) {
        wrapper.classList.add("has-error");
        if (errorEl) errorEl.textContent = message;
        field.setAttribute("aria-invalid", "true");
      } else {
        wrapper.classList.remove("has-error");
        if (errorEl) errorEl.textContent = "";
        field.removeAttribute("aria-invalid");
      }
    }

    function validateField(field) {
      const validator = validators[field.name];
      if (!validator) return true;
      const message = validator(field.value);
      setFieldError(field, message);
      return !message;
    }

    ["name", "email", "message"].forEach((fieldName) => {
      const field = form.elements[fieldName];
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.closest(".form-field").classList.contains("has-error")) {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const fieldsValid = ["name", "email", "message"].map((fieldName) =>
        validateField(form.elements[fieldName])
      );

      if (!fieldsValid.every(Boolean)) {
        status.textContent = "Please fix the highlighted fields before sending.";
        status.style.color = "#d9534f";
        return;
      }

      const submitBtn = form.querySelector(".form-submit");
      const label = submitBtn.querySelector(".btn__label");
      const originalLabel = label.textContent;

      submitBtn.disabled = true;
      label.textContent = "Sending...";

      // Simulated submission — replace with a real endpoint call when ready.
      setTimeout(() => {
        status.style.color = "";
        status.textContent = "Thanks — your message is in. I'll reply within one business day.";
        form.reset();
        submitBtn.disabled = false;
        label.textContent = originalLabel;
      }, 900);
    });
  }


  /* =========================================================
     15. FOOTER YEAR
     ========================================================= */
  function initFooterYear() {
    const yearEl = $("#year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }


  /* =========================================================
     INIT — RUN AFTER DOM IS READY
     ========================================================= */
  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initMobileNav();
    initStickyHeader();
    initSmoothScroll();
    initActiveNavTracking();
    initScrollReveal();
    initCounters();
    initSkillMeters();
    initTypingAnimation();
    initTestimonialSlider();
    initProjectFilter();
    initBackToTop();
    initContactForm();
    initFooterYear();
  });
})();