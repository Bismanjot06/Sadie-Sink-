/* ============================================================
   SADIE SINK — HER STORY
   Scroll storytelling engine (vanilla JS, rAF-driven)
   ============================================================ */
(function () {
  "use strict";

  var doc = document;
  var body = doc.body;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var q = function (s, c) { return (c || doc).querySelector(s); };
  var qa = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  if (!reduced) body.classList.add("js");
  body.classList.remove("no-js");

  /* ----------------------------------------------------------
     PRELOADER
     ---------------------------------------------------------- */
  (function preloader() {
    var el = q("#preloader");
    if (!el) return;
    var start = performance.now();
    var fontPromise = doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve();

    Promise.all([fontPromise, new Promise(function (r) { setTimeout(r, 700); })]).then(function () {
      setTimeout(function () {
        el.classList.add("is-done");
        body.classList.add("loaded");
        setTimeout(function () { el.remove(); }, 1600);
      }, 60);
    });
  })();

  /* ----------------------------------------------------------
     REVEAL ALL -- reveal on scroll
     ---------------------------------------------------------- */
  var revealEls = qa("[data-reveal]");
  function revealCheck() {
    var vh = window.innerHeight;
    revealEls.forEach(function (el) {
      if (el.classList.contains("revealed")) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.86 || r.bottom < 0) {
        el.classList.add("revealed");
        el.style.transitionDelay = (el.dataset.delay || 0) + "ms";
      }
    });
  }

  /* ----------------------------------------------------------
     HEADER solid state
     ---------------------------------------------------------- */
  var head = q("#siteHead");
  function headCheck() {
    if (!head) return;
    head.classList.toggle("is-solid", window.scrollY > 40);
  }

  /* ----------------------------------------------------------
     PINNED FILMOGRAPHY (translate track on scroll)
     ---------------------------------------------------------- */
  var film = q(".film");
  var viewport = q("#filmViewport");
  var track = q("#filmTrack");
  var progressEl = q(".film__progress i");
  var cards = qa(".card", track);
  var trackShift = 0;

  function measureFilm() {
    if (!film || !track) return;
    var padL = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    var avail = window.innerWidth - padL * 2;
    trackShift = Math.max(0, track.scrollWidth - avail);
  }

  function filmScroll() {
    if (!film || !viewport || trackShift <= 0) return;
    var rect = film.getBoundingClientRect();
    var total = rect.height - window.innerHeight;
    if (total <= 0) return;
    var p = Math.min(1, Math.max(0, -rect.top / total));
    track.style.transform = "translate3d(" + -p * trackShift + "px, 0, 0)";
    if (progressEl) progressEl.style.width = p * 100 + "%";

    var vh = window.innerHeight;
    var vw = window.innerWidth;
    cards.forEach(function (card) {
      var r = card.getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var hot = cx > vw * 0.3 && cx < vw * 0.75;
      card.classList.toggle("is-hot", hot);
    });
  }

  /* ----------------------------------------------------------
     WORD SCRUB (chapter III)
     ---------------------------------------------------------- */
  var words = qa("[data-sword]");
  var scrubHead = q("[data-scrub-head]");
  var wordPositions = [];

  function cacheWords() {
    wordPositions = words.map(function (w) {
      return w.getBoundingClientRect().top + window.scrollY;
    });
  }

  function wordScrub() {
    if (!words.length) return;
    var vh = window.innerHeight;
    var sy = window.scrollY;
    var litStart = vh * 0.8;
    var litEnd = vh * 0.42;
    wordPositions.forEach(function (docTop, i) {
      var t = 1 - (docTop - sy - litEnd) / (litStart - litEnd);
      var o = Math.min(1, Math.max(0.07, t));
      words[i].style.opacity = o;
      words[i].style.transform = "translateY(" + (18 * (1 - o)) + "px)";
      if (Math.abs(o - 1) < 0.001) words[i].classList.add("is-lit");
    });
    if (scrubHead) {
      var hTop = scrubHead.getBoundingClientRect().top;
      var hO = 1 - Math.max(0, Math.min(1, (hTop - vh * 0.4) / (vh * 0.5)));
      scrubHead.style.opacity = 0.15 + hO * 0.85;
    }
  }

  /* ----------------------------------------------------------
     HERO PARALLAX + masthead drift
     ---------------------------------------------------------- */
  var heroParallax = qa("[data-parallax]");
  var heroMast = q("#heroMast");
  var heroArch = q("#heroArch");
  var hero = q("#hero");

  function heroScroll() {
    if (!hero) return;
    var vh = window.innerHeight;
    var p = Math.min(1, window.scrollY / vh);
    heroParallax.forEach(function (el) {
      var f = parseFloat(el.dataset.parallax || "0.1");
      el.style.transform = "translate3d(0, " + p * (vh * f) + "px, 0)";
      if (el.id === "heroArch") {
        var scale = 1 + p * 0.12;
        el.style.transform = "translate3d(0, " + p * (vh * 0.5) + "px, 0) scale(" + scale + ")";
      }
    });
    if (heroMast) {
      var fade = 1 - Math.max(0, p - 0.15) / 0.5;
      heroMast.style.opacity = Math.max(0, fade);
      heroMast.style.transform = "translate3d(0, " + p * -140 + "px, 0)";
    }
  }

  /* ----------------------------------------------------------
     GALLERY & GENERIC parallax images (dark bg, footer band)
     ---------------------------------------------------------- */
  var darkBg = q("#darkBg");
  var footerBand = q(".footer__band");
  var prologueFrame = q("#prologueFrame");

  function imageParallax() {
    var vh = window.innerHeight;
    if (darkBg) {
      var r = darkBg.getBoundingClientRect();
      var drift = (r.top / vh) * 90;
      darkBg.style.transform = "translate3d(0, " + drift + "px, 0) scale(1.12)";
    }
    if (footerBand) {
      var rb = footerBand.getBoundingClientRect();
      footerBand.style.transform = "translate3d(0, " + (rb.top / vh) * 70 + "px, 0) scale(1.08)";
    }
    if (prologueFrame) {
      var rp = prologueFrame.getBoundingClientRect();
      var fy = Math.min(0, Math.max(-46, ((vh - rp.top) / vh - 0.5) * 90));
      var im = q("img", prologueFrame);
      if (im) im.style.transform = "scale(1.12) translate3d(0, " + fy + "px, 0)";
    }
  }

  /* ----------------------------------------------------------
     PROGRESS RAIL + topbar
     ---------------------------------------------------------- */
  var railFill = q("#railFill");
  var topbar = q("#topbarProgress");
  var railNums = qa(".rail__labels span");
  var sections = qa("main > section.chapter");

  function progressUpdate() {
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return;
    var p = Math.min(1, window.scrollY / max);
    if (railFill) railFill.style.height = p * 100 + "%";
    if (topbar) topbar.style.width = p * 100 + "%";
    if (railNums.length) {
      var active = Math.min(railNums.length - 1, Math.round(p * (railNums.length - 1)));
      railNums.forEach(function (n, i) { n.classList.toggle("is-active", i === active); });
    }
  }

  /* ----------------------------------------------------------
     EPILOGUE quote reveal-on-view
     ---------------------------------------------------------- */
  var epilogueQuote = q(".epilogue__quote");

  function epilogueScrub() {
    if (!epilogueQuote) return;
    var r = epilogueQuote.getBoundingClientRect();
    var vh = window.innerHeight;
    var t;
    if (r.top > vh) t = 0;
    else if (r.bottom < 0) t = 1;
    else {
      t = 1 - (r.top - vh * 0.7) / (vh * 0.6);
      t = Math.min(1, Math.max(0, t));
      t = t * t * (3 - 2 * t);
    }
    epilogueQuote.style.opacity = t;
    epilogueQuote.style.transform = "scale(" + (0.96 + 0.04 * t) + ") translateY(" + (26 * (1 - t)) + "px)";
  }

  /* ----------------------------------------------------------
     CURSOR
     ---------------------------------------------------------- */
  (function cursor() {
    var fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || reduced) return;
    var dot = q("#cursorDot");
    var ring = q("#cursorRing");
    if (!dot || !ring) return;

    body.classList.add("cursor-on");
    var mx = -100, my = -100, rx = -100, ry = -100;
    doc.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
    });

    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      dot.style.transform = "translate(" + (mx - 3) + "px, " + (my - 3) + "px)";
      ring.style.transform = "translate(" + (rx - 18) + "px, " + (ry - 18) + "px)";
      requestAnimationFrame(loop);
    })();

    var hot = "a, button, .gallery__frame, .gallery__note, .card__img, .gallery__note-img, .dossier";
    doc.addEventListener("mouseover", function (e) {
      if (e.target.closest(hot)) body.classList.add("cursor-hover");
    });
    doc.addEventListener("mouseout", function (e) {
      if (e.target.closest(hot)) body.classList.remove("cursor-hover");
    });
  })();

  /* ----------------------------------------------------------
     MASTER LOOP
     ---------------------------------------------------------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      progressUpdate();
      headCheck();
      heroScroll();
      filmScroll();
      wordScrub();
      imageParallax();
      epilogueScrub();
      revealCheck();
      ticking = false;
    });
  }

  if (!reduced) {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () {
      measureFilm();
      cacheWords();
      onScroll();
    });
    window.addEventListener("load", function () {
      measureFilm();
      cacheWords();
      revealCheck();
      onScroll();
    });
    document.fonts && document.fonts.ready.then(function () {
      measureFilm();
      cacheWords();
    });
    measureFilm();
    cacheWords();
    revealCheck();
    onScroll();
  } else {
    revealEls.forEach(function (el) { el.classList.add("revealed"); });
  }
})();