(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* Header scroll */
  var header = document.getElementById("header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile nav */
  var toggle = document.querySelector(".nav-toggle");
  var navMobile = document.getElementById("nav-mobile");
  if (toggle && navMobile) {
    function setNavOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) navMobile.removeAttribute("hidden");
      else navMobile.setAttribute("hidden", "");
      document.body.style.overflow = open ? "hidden" : "";
    }
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") !== "true";
      setNavOpen(open);
    });
    navMobile.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        setNavOpen(false);
      });
    });
  }

  /* Portfolio filters */
  var filters = document.querySelectorAll(".filter");
  var cards = document.querySelectorAll(".card[data-category]");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filters.forEach(function (b) {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      cards.forEach(function (card) {
        var cat = card.getAttribute("data-category");
        var show = f === "all" || cat === f;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  /* Scroll reveal */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");
  if (!reduceMotion && revealEls.length && "IntersectionObserver" in window) {
    var revObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revObs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      revObs.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Stat counters */
  var statNums = document.querySelectorAll(".stat-num[data-target]");
  function runCounters() {
    if (reduceMotion || !statNums.length) {
      statNums.forEach(function (el) {
        el.textContent = el.getAttribute("data-target");
      });
      return;
    }
    statNums.forEach(function (el) {
      var target = parseInt(el.getAttribute("data-target"), 10);
      var duration = 1400;
      var start = 0;
      var startTime = null;
      function easeOut(t) {
        return 1 - Math.pow(1 - t, 3);
      }
      function step(ts) {
        if (!startTime) startTime = ts;
        var p = Math.min((ts - startTime) / duration, 1);
        var v = Math.round(start + (target - start) * easeOut(p));
        el.textContent = String(v);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  var heroStats = document.querySelector(".hero-stats");
  if (heroStats && "IntersectionObserver" in window && !reduceMotion) {
    var once = false;
    var statObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !once) {
            once = true;
            runCounters();
            statObs.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    statObs.observe(heroStats);
  } else {
    runCounters();
  }
})();
