(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initSectionReveal() {
    var sections = document.querySelectorAll(
      "main .section--ws, main .section, main .service-detail, main .cta-band, main > article.service-detail"
    );

    sections.forEach(function (section) {
      section.classList.add("scroll-reveal");
    });

    if (!sections.length) return;

    if (reduced) {
      sections.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );

    sections.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initTyping() {
    var el = document.querySelector(".hero--ws [data-typing-words]");
    if (!el) return;

    var words = (el.getAttribute("data-typing-words") || "")
      .split("|")
      .map(function (w) {
        return w.trim();
      })
      .filter(Boolean);
    if (!words.length) return;
    el.textContent = words[0].slice(0, 1);

    var speed = parseInt(el.getAttribute("data-typing-speed") || "85", 10);
    var pause = parseInt(el.getAttribute("data-typing-pause") || "2200", 10);
    var wordIndex = 0;
    var charIndex = 0;
    var deleting = false;

    function tick() {
      var word = words[wordIndex];
      if (!deleting) {
        el.textContent = word.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === word.length) {
          deleting = true;
          setTimeout(tick, pause);
          return;
        }
        setTimeout(tick, speed);
      } else {
        el.textContent = word.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(tick, speed * 2);
          return;
        }
        setTimeout(tick, speed * 0.55);
      }
    }

    tick();
  }

  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initStatCounters() {
    document.querySelectorAll(".hero__stats .stat-item strong").forEach(function (el) {
      var text = el.textContent.trim();
      var match = text.match(/^(\d+)\+?$/);
      if (!match) return;

      var target = parseInt(match[1], 10);
      var suffix = text.indexOf("+") >= 0 ? "+" : "";
      var counted = false;

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting || counted) return;
            counted = true;
            var start = 0;
            var duration = 1200;
            var startTime = null;

            function step(ts) {
              if (!startTime) startTime = ts;
              var p = Math.min((ts - startTime) / duration, 1);
              var ease = 1 - Math.pow(1 - p, 3);
              el.textContent = Math.floor(start + (target - start) * ease) + suffix;
              if (p < 1) requestAnimationFrame(step);
              else el.classList.add("is-counted");
            }
            requestAnimationFrame(step);
            observer.unobserve(el);
          });
        },
        { threshold: 0.5 }
      );
      observer.observe(el);
    });
  }

  function init() {
    if (reduced) document.documentElement.classList.add("motion-reduce");
    initSectionReveal();
    initTyping();
    initHeaderScroll();
    initStatCounters();
  }

  function boot() {
    init();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
