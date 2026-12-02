(() => {
  "use strict";
  const checklist = document.querySelector(".visitor-checklist");
  if (checklist) {
    const button = checklist.querySelector(".checklist-print");
    const labels = {
      en: "Print checklist",
      am: "ዝርዝሩን ያትሙ",
      om: "Tarreewwan chaapisi"
    };
    const baseLabel = () => labels[document.documentElement.lang] || labels.en;
    const update = () => {
      const items = [...checklist.querySelectorAll('input[type="checkbox"]')];
      const done = items.filter(item => item.checked).length;
      if (button) button.textContent = done ? `${baseLabel()} · ${done}/${items.length}` : baseLabel();
    };
    /* Delegate: translation restore can replace the checkbox nodes. */
    checklist.addEventListener("change", (event) => {
      if (event.target.matches('input[type="checkbox"]')) update();
    });
    new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    document.querySelector("#language-select")?.addEventListener("change", update);
    update();
  }
})();

/* Scroll progress + sticky header feedback (works on every page). */
(() => {
  "use strict";
  const header = document.querySelector(".site-header");
  const bar = document.querySelector(".scroll-progress span");
  const root = document.documentElement;
  let frame = 0;
  function update() {
    frame = 0;
    const top = window.scrollY || root.scrollTop || 0;
    header?.classList.toggle("is-scrolled", top > 24);
    if (bar) {
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, top / max));
      bar.style.transform = `scaleX(${ratio})`;
    }
  }
  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("load", update);
  update();
})();

/* Highlight the navigation link for the section currently in view. */
(() => {
  "use strict";
  const links = [...document.querySelectorAll('.site-nav a[href^="#"]:not(.nav-cta)')];
  if (!links.length || !("IntersectionObserver" in window)) return;
  const byId = new Map(links.map(link => [link.getAttribute("href").slice(1), link]));
  const targets = [...byId.keys()].map(id => document.getElementById(id)).filter(Boolean);
  const visible = new Set();
  function mark(target) {
    links.forEach(link => {
      const current = target ? link === byId.get(target.id) : false;
      link.classList.toggle("is-current", current);
      if (current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  /* Keep the highlight on the section nearest the reading line, and clear it
     when nothing is in range (for example while the hero fills the screen). */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    if (!visible.size) { mark(null); return; }
    const line = window.innerHeight * 0.45;
    let best = null;
    let distance = Infinity;
    visible.forEach(target => {
      const rect = target.getBoundingClientRect();
      const next = Math.abs((rect.top + rect.bottom) / 2 - line);
      if (next < distance) { distance = next; best = target; }
    });
    mark(best);
  }, { rootMargin: "-40% 0px -55% 0px" });
  targets.forEach(target => observer.observe(target));
})();

/* Hero photo slideshow + header state */
(() => {
  "use strict";
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const slides = [...hero.querySelectorAll(".hero-slide")];
  const dots = [...hero.querySelectorAll(".hero-dots button")];
  const pauseButton = hero.querySelector(".hero-pause");
  if (slides.length < 2) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let index = 0, timer = null, manuallyPaused = reduce, hoverPaused = false, touchStart = null;
  function labelControl() {
    if (!pauseButton) return;
    const language = document.documentElement.lang;
    const labels = {
      en: { pause: "Pause slideshow", play: "Play slideshow" },
      am: { pause: "የስላይድ ትርኢቱን ያቁሙ", play: "የስላይድ ትርኢቱን ያጫውቱ" },
      om: { pause: "Slideshow dhaabi", play: "Slideshow jalqabi" }
    }[language] || { pause: "Pause slideshow", play: "Play slideshow" };
    const text = manuallyPaused ? labels.play : labels.pause;
    pauseButton.setAttribute("aria-label", text);
    pauseButton.title = text;
    pauseButton.innerHTML = `<span aria-hidden="true">${manuallyPaused ? "▶" : "Ⅱ"}</span>`;
  }
  function loadSlide(slide) {
    if (slide && !slide.getAttribute("src") && slide.dataset.src) slide.src = slide.dataset.src;
  }
  function show(next) {
    index = (next + slides.length) % slides.length;
    loadSlide(slides[index]);
    loadSlide(slides[(index + 1) % slides.length]);
    slides.forEach((slide, i) => slide.classList.toggle("is-active", i === index));
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === index);
      dot.setAttribute("aria-current", String(i === index));
    });
  }
  function stop() { if (timer) window.clearInterval(timer); timer = null; }
  function start() {
    stop();
    if (!reduce && !manuallyPaused && !hoverPaused && !document.hidden) {
      timer = window.setInterval(() => show(index + 1), 6500);
    }
  }
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      /* Choosing a specific slide is an explicit play request too. */
      hoverPaused = false;
      show(i);
      start();
    });
    dot.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const direction = event.key === "ArrowRight" ? 1 : -1;
      const next = (i + direction + dots.length) % dots.length;
      dots[next].focus();
      show(next);
      start();
    });
  });
  if (pauseButton) {
    pauseButton.hidden = reduce;
    pauseButton.addEventListener("click", () => {
      manuallyPaused = !manuallyPaused;
      /* An explicit Play request wins over hover/focus pausing. */
      if (!manuallyPaused) hoverPaused = false;
      labelControl();
      start();
    });
  }
  /* Give readers control: pause while hovering or moving focus inside the hero. */
  if (window.matchMedia("(hover: hover)").matches) {
    hero.addEventListener("pointerenter", () => { hoverPaused = true; stop(); });
    hero.addEventListener("pointerleave", () => { hoverPaused = false; start(); });
  }
  hero.addEventListener("focusin", () => { hoverPaused = true; stop(); });
  hero.addEventListener("focusout", (event) => {
    if (hero.contains(event.relatedTarget)) return;
    hoverPaused = false;
    start();
  });
  /* Horizontal swipe on touch screens. */
  hero.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1 || event.target.closest("button, a")) { touchStart = null; return; }
    touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }, { passive: true });
  hero.addEventListener("touchend", (event) => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy)) return;
    show(index + (dx < 0 ? 1 : -1));
    start();
  }, { passive: true });
  document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
  document.documentElement.addEventListener("langchange", labelControl);
  const languageSelect = document.querySelector("#language-select");
  if (languageSelect) languageSelect.addEventListener("change", () => { labelControl(); show(index); });
  show(0);
  labelControl();
  start();
})();

/* Scroll reveal + graceful handling of any image that fails to load. */
(() => {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = [...document.querySelectorAll(".section-heading, .places-heading, .photo-heading, .culture-entry, .knowledge-card, .stay-entry, .getting-grid article, .photo-card, .place-entry, .trip-planner, .map-block, .visitor-layout > *, .about-map-block, .about-photo-heading")];
  if (!reduce && "IntersectionObserver" in window && targets.length) {
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      io.unobserve(entry.target);
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach((el) => {
      el.classList.add("reveal");
      /* Small stagger for items that share a parent. */
      const index = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      if (index > 0 && index < 6) el.style.transitionDelay = `${index * 55}ms`;
      io.observe(el);
    });
  }
  const drop = (img) => {
    const card = img.closest(".photo-card");
    if (!card) { img.style.visibility = "hidden"; return; }
    card.remove();
    document.dispatchEvent(new CustomEvent("gallerychange"));
  };
  document.querySelectorAll(".photo-card img").forEach((img) => {
    img.addEventListener("error", () => drop(img), { once: true });
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) drop(img);
  });
})();
