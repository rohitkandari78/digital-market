(function () {
  var section = document.querySelector(".contact-section");
  var card = document.getElementById("contact-form");
  var ambient = document.querySelector(".contact-ambient");
  var mainContent = document.getElementById("main-content");

  if (!section || !card) {
    return;
  }

  var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reducedMotion && reducedMotion.matches) {
    return;
  }

  function docTop(el) {
    var sy = window.pageYOffset || document.documentElement.scrollTop || 0;
    return el.getBoundingClientRect().top + sy;
  }

  function getTravelConfig() {
    var w = window.innerWidth || 1280;
    if (w >= 960) {
      return { cardY: 76, ambientY: 112 };
    }
    if (w >= 680) {
      return { cardY: 34, ambientY: 56 };
    }
    return { cardY: 20, ambientY: 32 };
  }

  function getScrollSpan() {
    var vh = window.innerHeight || 800;
    var maxScroll = Math.max(120, document.documentElement.scrollHeight - vh);
    var sectionBottomDoc = docTop(section) + section.offsetHeight;
    var idealEnd = sectionBottomDoc - vh * 0.72;
    return Math.max(140, Math.min(maxScroll, idealEnd));
  }

  function applyCardGlow(progress) {
    card.style.setProperty("--contact-glow", progress.toFixed(3));
  }

  /* Primary: GSAP + ScrollTrigger scrubbed parallax */
  if (window.gsap && window.ScrollTrigger) {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    var triggerEl = mainContent || section;
    var mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 960px)",
        isTablet: "(min-width: 680px) and (max-width: 959px)",
        isMobile: "(max-width: 679px)"
      },
      function (context) {
        var c = context.conditions;
        var cardY = c.isDesktop ? 76 : (c.isTablet ? 34 : 20);
        var ambientY = c.isDesktop ? 112 : (c.isTablet ? 56 : 32);

        var tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerEl,
            start: function () {
              return "top " + Math.round(docTop(triggerEl)) + "px";
            },
            end: function () {
              return "+=" + Math.round(getScrollSpan());
            },
            scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: function (self) {
              applyCardGlow(self.progress);
            }
          }
        });

        tl.fromTo(
          card,
          { y: 0 },
          { y: cardY, ease: "none", force3D: true },
          0
        );

        if (ambient) {
          tl.fromTo(
            ambient,
            { y: 0, scale: 0.98 },
            { y: ambientY, scale: 1.08, ease: "none", force3D: true },
            0
          );
        }

        return function () {
          applyCardGlow(0);
        };
      }
    );

    if (reducedMotion && reducedMotion.addEventListener) {
      reducedMotion.addEventListener("change", function (evt) {
        if (evt.matches) {
          mm.revert();
        }
      });
    }
    return;
  }

  /* Progressive fallback: smooth rAF scroll-linked easing when GSAP CDN is unavailable */
  var currentProgress = 0;
  var targetProgress = 0;
  var rafId = 0;

  function computeTargetProgress() {
    var span = getScrollSpan();
    var sy = window.pageYOffset || document.documentElement.scrollTop || 0;
    var p = span > 0 ? sy / span : 0;
    return Math.max(0, Math.min(1, p));
  }

  function renderFrame() {
    var cfg = getTravelConfig();
    currentProgress += (targetProgress - currentProgress) * 0.14;

    if (Math.abs(targetProgress - currentProgress) < 0.0008) {
      currentProgress = targetProgress;
    }

    var y = cfg.cardY * currentProgress;
    card.style.transform = "translate3d(0, " + y.toFixed(2) + "px, 0)";
    applyCardGlow(currentProgress);

    if (ambient) {
      var ay = cfg.ambientY * currentProgress;
      var sc = 0.98 + 0.1 * currentProgress;
      ambient.style.transform = "translate3d(0, " + ay.toFixed(2) + "px, 0) scale(" + sc.toFixed(3) + ")";
    }

    if (Math.abs(targetProgress - currentProgress) > 0.0008) {
      rafId = window.requestAnimationFrame(renderFrame);
    } else {
      rafId = 0;
    }
  }

  function scheduleUpdate() {
    targetProgress = computeTargetProgress();
    if (!rafId) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });

  targetProgress = computeTargetProgress();
  currentProgress = targetProgress;
  renderFrame();
})();
