(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Footer year */
  $("#year").textContent = new Date().getFullYear();

  /* 1. Hero name: split into letters; letters near the cursor get wider and lighter */
  var nameEl = $("#hero-name");
  nameEl.setAttribute("aria-label", "Saumya Ranjan Nayak");
  var index = 0;
  $$(".line", nameEl).forEach(function (line) {
    var text = line.textContent;
    line.textContent = "";
    line.setAttribute("aria-hidden", "true");
    Array.prototype.forEach.call(text, function (char) {
      var s = document.createElement("span");
      s.className = "ch";
      s.textContent = char;
      s.style.setProperty("--i", index++);
      line.appendChild(s);
    });
  });

  if (!reduce && finePointer) {
    var chars = $$(".ch", nameEl);
    var hero = $(".hero");
    var px = null, py = null, raf = 0, RADIUS = 240;

    var paint = function () {
      raf = 0;
      chars.forEach(function (el) {
        var t = 0;
        if (px !== null) {
          var r = el.getBoundingClientRect();
          var d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
          t = Math.max(0, 1 - d / RADIUS);
          t = t * t * (3 - 2 * t); // smoothstep
        }
        el.style.setProperty("--w", (75 + 25 * t).toFixed(1));
        el.style.setProperty("--b", (800 - 420 * t).toFixed(0));
      });
    };
    var queue = function () { if (!raf) raf = requestAnimationFrame(paint); };

    hero.addEventListener("pointermove", function (e) { px = e.clientX; py = e.clientY; queue(); });
    hero.addEventListener("pointerleave", function () { px = null; queue(); });
  }

  /* 2. Typing role line */
  var typed = $(".typed");
  if (typed && !reduce) {
    var phrases = JSON.parse(typed.getAttribute("data-phrases"));
    var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
    (async function loop() {
      var p = 0, n;
      for (;;) {
        await wait(2200);
        var cur = phrases[p];
        for (n = cur.length; n >= 0; n--) { typed.textContent = cur.slice(0, n); await wait(28); }
        p = (p + 1) % phrases.length;
        var next = phrases[p];
        for (n = 1; n <= next.length; n++) { typed.textContent = next.slice(0, n); await wait(55); }
      }
    })();
  }

  /* 3. Skills ticker: duplicate the list once so the loop is seamless */
  var track = $(".marquee-track");
  if (track && !reduce) {
    $$("li", track).forEach(function (li) {
      var c = li.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      track.appendChild(c);
    });
  }

  /* 4. Count-up numbers */
  var yearsEl = $("[data-years]");
  if (yearsEl) {
    yearsEl.setAttribute("data-count", Math.floor((Date.now() - new Date("2018-07-01")) / 31557600000));
    yearsEl.textContent = yearsEl.getAttribute("data-count");
  }
  var counters = $$("[data-count]");
  if (!reduce && "IntersectionObserver" in window) {
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        countIO.unobserve(e.target);
        var el = e.target, end = +el.getAttribute("data-count"), t0 = performance.now(), dur = 1200;
        (function step(t) {
          var k = Math.min(1, (t - t0) / dur);
          el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
          if (k < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { el.textContent = "0"; countIO.observe(el); });
  }

  /* 5. Scroll reveals and section rules */
  var revealTargets = $$(".reveal, .section");
  if (reduce || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) { el.classList.add("in"); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealTargets.forEach(function (el) { revealIO.observe(el); });
  }

  /* 6. Reading progress bar */
  var bar = $(".progress"), ticking = false;
  var onScroll = function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      bar.style.transform = "scaleX(" + (max > 0 ? h.scrollTop / max : 0) + ")";
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 7. Highlight the nav link of the section you're reading */
  if ("IntersectionObserver" in window) {
    var links = $$(".site-header nav a");
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) {
          if (l.getAttribute("href") === "#" + e.target.id) l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(function (l) {
      var s = $(l.getAttribute("href"));
      if (s) navIO.observe(s);
    });
  }
})();
