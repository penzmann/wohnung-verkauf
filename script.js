/* ============================================================
   ST. VALENTIN · 72 m²  —  script.js v5
   Counter, Tilt, Mesh-Orb, Sandwich-Menü, Countdown, Lightbox.
   ============================================================ */

(function () {
  "use strict";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktop = window.matchMedia("(hover: hover) and (min-width: 1024px)").matches;

  /* -----------------------------------------------------------
     Lucide Icons
     ----------------------------------------------------------- */
  function initIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initIcons);
  } else {
    initIcons();
  }
  window.addEventListener("load", initIcons);

  /* -----------------------------------------------------------
     Hero Reveal-Animation triggern
     ----------------------------------------------------------- */
  const hero = document.querySelector(".hero");
  if (hero) {
    requestAnimationFrame(() => {
      setTimeout(() => hero.classList.add("is-loaded"), 80);
    });
  }

  /* -----------------------------------------------------------
     Scroll Progress Bar
     ----------------------------------------------------------- */
  const progress = document.getElementById("scroll-progress");
  function updateProgress() {
    if (!progress) return;
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (scrolled / max) * 100 : 0;
    progress.style.width = pct + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  /* -----------------------------------------------------------
     Sticky Nav  ·  Scroll-Klasse
     ----------------------------------------------------------- */
  const nav = document.getElementById("nav");
  function onScroll() {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* -----------------------------------------------------------
     Sandwich-Menü
     ----------------------------------------------------------- */
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  const menuLinks = menu ? menu.querySelectorAll("a") : [];

  function toggleMenu(force) {
    const willOpen = typeof force === "boolean"
      ? force
      : !document.body.classList.contains("menu-open");
    document.body.classList.toggle("menu-open", willOpen);
    if (burger) burger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    if (menu) menu.setAttribute("aria-hidden", willOpen ? "false" : "true");
    if (burger) burger.setAttribute("aria-label", willOpen ? "Menü schließen" : "Menü öffnen");
  }
  if (burger) burger.addEventListener("click", () => toggleMenu());
  menuLinks.forEach((link) => link.addEventListener("click", () => toggleMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) toggleMenu(false);
  });

  /* -----------------------------------------------------------
     Smooth Scroll mit Nav-Offset
     ----------------------------------------------------------- */
  const navHeight = () => (nav ? nav.offsetHeight : 0);
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#" || targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight() - 12;
      window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
    });
  });

  /* -----------------------------------------------------------
     Reveal on Scroll (mit Stagger über data-stagger)
     ----------------------------------------------------------- */
  const revealSelectors = [
    ".bento__card",
    ".pillar",
    ".gallery__item",
    ".feature",
    ".flex-card",
    ".compare__col",
    ".faq__item",
    ".contact-card",
    ".facts__row",
    ".poi__item",
    ".section-head",
    ".story__body",
    ".facts__note",
    ".plan__figure",
    ".feature--with-image"
  ];
  document.querySelectorAll(revealSelectors.join(",")).forEach((el) => {
    el.classList.add("reveal");
  });

  // Stagger pro Sektion vergeben (innerhalb von Card-Gruppen)
  document.querySelectorAll(".bento, .features__grid, .flex__grid, .contact__cards, .story__pillars, .gallery__grid, .compare__grid")
    .forEach((group) => {
      const items = Array.from(group.children).filter((c) => c.classList.contains("reveal"));
      items.forEach((item, i) => {
        item.setAttribute("data-stagger", Math.min(i + 1, 6));
      });
    });

  // FAQ und POI individuell staggern (max 6)
  document.querySelectorAll(".faq__list, .poi, .facts__list").forEach((group) => {
    const items = Array.from(group.children).filter((c) => c.classList.contains("reveal"));
    items.forEach((item, i) => {
      item.setAttribute("data-stagger", Math.min((i % 6) + 1, 6));
    });
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  /* -----------------------------------------------------------
     Counter-Animation (für Bento-Zahlen etc.)
     ----------------------------------------------------------- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    if (isNaN(target)) return;
    const duration = 1600;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  const counters = document.querySelectorAll(".counter");
  if ("IntersectionObserver" in window && counters.length) {
    const cObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            cObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => cObs.observe(c));
  } else {
    counters.forEach((el) => {
      const t = parseInt(el.dataset.target, 10);
      if (!isNaN(t)) el.textContent = t;
    });
  }

  /* -----------------------------------------------------------
     Countdown  ·  Tage bis 01. Mai 2027 (Europe/Vienna)
     ----------------------------------------------------------- */
  const countdownEl = document.getElementById("countdown-number");
  const TARGET_DATE = new Date("2027-05-01T00:00:00+02:00");
  let lastDays = null;

  function calcDays() {
    const now = new Date();
    const diffMs = TARGET_DATE.getTime() - now.getTime();
    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  }

  function updateCountdown() {
    if (!countdownEl) return;
    const days = calcDays();

    if (days <= 0) {
      countdownEl.textContent = "Bereit";
      const label = document.querySelector(".countdown__label");
      if (label) label.textContent = "Übergabe ist möglich";
      return;
    }
    if (days === lastDays) return;

    countdownEl.classList.add("flip");
    setTimeout(() => {
      countdownEl.textContent = days.toLocaleString("de-AT");
      countdownEl.classList.remove("flip");
    }, 220);
    lastDays = days;
  }

  if (countdownEl) {
    const initial = calcDays();
    if (initial > 0) {
      countdownEl.textContent = initial.toLocaleString("de-AT");
      lastDays = initial;
    } else {
      updateCountdown();
    }
    setInterval(updateCountdown, 60 * 1000);
  }

  /* Hero-Mesh-Orbs sind reine CSS-Animation (kein JS nötig) */

  /* -----------------------------------------------------------
     Tilt-Cards (subtil, performant — kombiniert mit Lift)
     ----------------------------------------------------------- */
  if (isDesktop && !reduced) {
    document.querySelectorAll("[data-tilt], [data-tilt-soft]").forEach((card) => {
      const soft = card.hasAttribute("data-tilt-soft");
      const max = soft ? 3 : 6;
      const lift = soft ? -2 : -4;

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rx = ((y - cy) / cy) * -max;
        const ry = ((x - cx) / cx) * max;
        card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${lift}px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* -----------------------------------------------------------
     Floating Action Button
     ----------------------------------------------------------- */
  const fab = document.querySelector(".fab");
  if (fab && "IntersectionObserver" in window) {
    const hero = document.querySelector(".hero");
    const contact = document.getElementById("kontakt");
    let pastHero = false;
    let inContact = false;

    function updateFab() {
      fab.classList.toggle("is-visible", pastHero && !inContact);
    }

    if (hero) {
      const heroObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            pastHero = !entry.isIntersecting;
            updateFab();
          });
        },
        { threshold: 0.1 }
      );
      heroObs.observe(hero);
    }
    if (contact) {
      const contactObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inContact = entry.isIntersecting;
            updateFab();
          });
        },
        { threshold: 0.2 }
      );
      contactObs.observe(contact);
    }
  } else if (fab) {
    fab.classList.add("is-visible");
  }

  /* -----------------------------------------------------------
     Parallax Hero-Bild (sehr subtil)
     ----------------------------------------------------------- */
  if (!reduced) {
    const heroImg = document.getElementById("hero-img");
    if (heroImg) {
      let ticking = false;
      window.addEventListener("scroll", () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            const y = Math.min(window.scrollY * 0.10, 40);
            heroImg.style.transform = `translate3d(0, ${y}px, 0) scale(1.06)`;
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }
  }

  /* -----------------------------------------------------------
     Lightbox
     ----------------------------------------------------------- */
  const galleryItems = document.querySelectorAll(".gallery__item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");
  const lbCurrent = document.getElementById("lightbox-current");
  const lbTotal = document.getElementById("lightbox-total");

  const galleryData = Array.from(galleryItems).map((item) => {
    const img = item.querySelector("img");
    const title = item.querySelector(".gallery__title");
    const sub = item.querySelector(".gallery__sub");
    return {
      src: img ? img.src : "",
      alt: img ? img.alt : "",
      caption: (title ? title.textContent.trim() : "") + (sub ? " — " + sub.textContent.trim() : "")
    };
  });

  if (lbTotal) lbTotal.textContent = String(galleryData.length).padStart(2, "0");
  let currentIndex = 0;

  function openLightbox(idx) {
    if (!lightbox || !galleryData[idx]) return;
    currentIndex = idx;
    updateLightbox();
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    setTimeout(() => lbClose && lbClose.focus(), 100);
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  function updateLightbox() {
    const data = galleryData[currentIndex];
    if (!data) return;
    lightboxImg.src = data.src;
    lightboxImg.alt = data.alt;
    lightboxCaption.textContent = data.caption;
    if (lbCurrent) lbCurrent.textContent = String(currentIndex + 1).padStart(2, "0");
  }
  function navigate(direction) {
    currentIndex = (currentIndex + direction + galleryData.length) % galleryData.length;
    updateLightbox();
  }

  galleryItems.forEach((item, idx) => {
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", `Bild ${idx + 1} öffnen`);
    item.addEventListener("click", () => openLightbox(idx));
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => navigate(-1));
  if (lbNext) lbNext.addEventListener("click", () => navigate(1));
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") navigate(-1);
    if (e.key === "ArrowRight") navigate(1);
  });

})();
