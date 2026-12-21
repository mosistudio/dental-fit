/* Dental Fit — shared interaction layer.
   Every page loads this; behaviour is driven by data-attributes in the markup. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* -- 1. page load: staggered entrance ---------------------------------- */
  function bootLoad() {
    $$("[data-load]").forEach(function (el, i) {
      el.style.setProperty("--d", (parseInt(el.getAttribute("data-load"), 10) || i * 90) + "ms");
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { document.body.classList.add("loaded"); });
    });
  }

  /* -- 2. scroll reveal, with per-section rhythm -------------------------- */
  /* data-rhythm: "calm" (slow, near-simultaneous) | "brisk" (tight stagger)
     | default. Sections deliberately differ so the page has a cadence.      */
  function bootReveal() {
    var sections = $$("[data-reveal]");
    if (reduced || !("IntersectionObserver" in window)) {
      sections.forEach(function (s) { s.classList.add("is-in"); });
      return;
    }
    var narrow = window.matchMedia("(max-width: 720px)").matches;
    sections.forEach(function (sec) {
      var rhythm = sec.getAttribute("data-rhythm") || "";
      var step = rhythm === "calm" ? 130 : rhythm === "brisk" ? 55 : 90;
      if (narrow) step = Math.round(step * 0.6);
      var items = $$("[data-anim]", sec);
      items.forEach(function (el, i) {
        if (!el.style.getPropertyValue("--d")) {
          el.style.setProperty("--d", i * step + "ms");
        }
      });
      if (rhythm === "calm") sec.classList.add("calm");
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });
    sections.forEach(function (s) { io.observe(s); });
    // safety: anything still hidden after 3s that is on screen gets shown
    setTimeout(function () {
      sections.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) s.classList.add("is-in");
      });
    }, 3000);
  }

  /* -- 3. scroll parallax + header state + mobile bar --------------------- */
  function bootScroll() {
    var pars = $$("[data-par]").map(function (el) {
      return { el: el, k: parseFloat(el.getAttribute("data-par")) || 0 };
    });
    // images that drift inside their own frame as the section passes
    var imgPars = $$("[data-imgpar]").map(function (el) {
      return { el: el, img: $("img", el), k: parseFloat(el.getAttribute("data-imgpar")) || 0 };
    }).filter(function (o) { return o.img; });
    var header = $(".site-header");
    var bar = $(".mobile-bar");
    var ticking = false;
    function apply() {
      ticking = false;
      var y = window.scrollY || 0;
      if (header) header.classList.toggle("is-stuck", y > 24);
      if (bar) bar.classList.toggle("is-on", y > 340);
      if (reduced) return;
      var damp = window.innerWidth < 760 ? 0.34 : 1;
      pars.forEach(function (p) {
        p.el.style.transform = "translate3d(0," + (-y * p.k * damp).toFixed(2) + "px,0)";
      });
      var vh = window.innerHeight;
      imgPars.forEach(function (o) {
        var r = o.el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        // -1 .. 1 as the frame crosses the viewport
        var t = (r.top + r.height / 2 - vh / 2) / (vh / 2);
        o.img.style.setProperty("--ky", (t * o.k * 100 * damp).toFixed(2) + "px");
      });
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(apply); }
    }, { passive: true });
    apply();
  }

  /* -- 4. hero: subtle float + pointer-driven light shift ----------------- */
  /* Round 8: the hero is now a photograph with a glass panel over it, so the
     old cursor-parallax scene and the tooth->aligner scroll journey (which
     both depended on a separate travelling layer) are retired — a flattened
     photo can't travel as a layer. The tooth's "very subtle floating
     movement" from the brief now lives entirely in CSS (see .hero-bg's
     animation in section 7); there is nothing left for JS to drive here. */

  /* -- 5. mobile drawer --------------------------------------------------- */
  function bootDrawer() {
    var drawer = $("#nav-drawer");
    var open = $(".nav-toggle");
    if (!drawer || !open) return;
    var close = $(".drawer-close", drawer);
    function show() {
      drawer.classList.add("is-open");
      requestAnimationFrame(function () { drawer.classList.add("is-shown"); });
      document.body.style.overflow = "hidden";
      open.setAttribute("aria-expanded", "true");
      var f = drawer.querySelector("a,button"); if (f) f.focus();
    }
    function hide() {
      drawer.classList.remove("is-shown");
      open.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      setTimeout(function () { drawer.classList.remove("is-open"); }, 260);
    }
    open.addEventListener("click", show);
    if (close) close.addEventListener("click", hide);
    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) hide();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) hide();
    });
  }



  /* -- 7. before/after drag-to-compare ------------------------------------ */
  /* The range input is the source of truth (keyboard + a11y for free); a
     pointer listener on the frame itself just moves the same input so
     dragging anywhere on the photo feels natural, not only on the handle. */
  function bootCompare() {
    $$("[data-compare]").forEach(function (frame) {
      var input = $("[data-compare-input]", frame);
      if (!input) return;
      function set(v) {
        v = Math.max(0, Math.min(100, v));
        input.value = v;
        frame.style.setProperty("--pos", v + "%");
      }
      input.addEventListener("input", function () { set(parseFloat(input.value)); });
      set(parseFloat(input.value) || 50);

      // Listen on the input itself — it is the topmost element covering the
      // whole frame, so it always receives the pointer. A document-level
      // move/up while dragging (rather than relying on setPointerCapture)
      // avoids fighting the browser's own implicit capture on range inputs.
      var dragging = false;
      function fromClientX(x) {
        var r = frame.getBoundingClientRect();
        set(((x - r.left) / r.width) * 100);
      }
      input.addEventListener("pointerdown", function (e) {
        dragging = true;
        fromClientX(e.clientX);
      });
      document.addEventListener("pointermove", function (e) {
        if (dragging) fromClientX(e.clientX);
      });
      document.addEventListener("pointerup", function () { dragging = false; });
      document.addEventListener("pointercancel", function () { dragging = false; });

      // Phone + tablet: the cases sit in a sideways swipe row, where the range
      // input is switched off in CSS so a swipe on the photo scrolls the row.
      // The round grip is then the one thing that drags the comparison.
      var grip = $(".ba-grip", frame);
      if (grip) grip.addEventListener("pointerdown", function (e) {
        dragging = true;
        e.preventDefault();
      });
    });
  }

  /* -- 7b. "Read more" on long copy (phone + tablet only) ------------------ */
  /* Long paragraphs are clamped to a few lines in CSS section 19; this adds
     the toggle, and only where the text really is cut off. */
  function bootClamp() {
    if (!window.matchMedia("(max-width:1100px)").matches) return;
    $$(".doc-body, [data-clamp]").forEach(function (el, i) {
      if (el.classList.contains("is-clamp") || el.dataset.clampDone) return;
      el.dataset.clampDone = "1";
      el.classList.add("is-clamp");
      if (el.scrollHeight <= el.clientHeight + 4) { el.classList.remove("is-clamp"); return; }
      if (!el.id) el.id = "clamp-" + i;
      var btn = document.createElement("button");
      btn.type = "button"; btn.className = "clamp-more";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", el.id);
      btn.textContent = "Read more";
      btn.addEventListener("click", function () {
        var open = el.classList.toggle("is-clamp") === false;
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.textContent = open ? "Show less" : "Read more";
      });
      el.insertAdjacentElement("afterend", btn);
    });
  }

  /* -- 8. horizontal rails ------------------------------------------------ */
  function bootRails() {
    $$("[data-rail]").forEach(function (rail) {
      var wrap = rail.closest("section") || document;
      var prev = $("[data-rail-prev]", wrap);
      var next = $("[data-rail-next]", wrap);
      function page(dir) {
        var card = rail.firstElementChild;
        var gap = parseFloat(getComputedStyle(rail).columnGap || getComputedStyle(rail).gap) || 18;
        var w = card ? card.getBoundingClientRect().width + gap : 200;
        rail.scrollBy({ left: dir * w * 2, behavior: reduced ? "auto" : "smooth" });
      }
      function sync() {
        if (prev) prev.disabled = rail.scrollLeft < 8;
        if (next) next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8;
      }
      if (prev) prev.addEventListener("click", function () { page(-1); });
      if (next) next.addEventListener("click", function () { page(1); });
      rail.addEventListener("scroll", sync, { passive: true });
      window.addEventListener("resize", sync);
      sync();

      // mouse-drag to scroll, so the rail feels grabbable, not just swipeable
      var down = false, startX = 0, startLeft = 0, moved = false;
      rail.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "touch") return; // native touch scroll is better left alone
        down = true; moved = false;
        startX = e.clientX; startLeft = rail.scrollLeft;
        rail.setPointerCapture(e.pointerId);
      });
      rail.addEventListener("pointermove", function (e) {
        if (!down) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 3) moved = true;
        rail.scrollLeft = startLeft - dx;
      });
      rail.addEventListener("pointerup", function () { down = false; });
      rail.addEventListener("pointercancel", function () { down = false; });
      rail.addEventListener("click", function (e) {
        if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
      }, true);
    });
  }

  function boot() {
    bootLoad(); bootReveal(); bootScroll();
    bootDrawer(); bootRails(); bootCompare(); bootClamp();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else { boot(); }
})();
