        });
        portalRo.observe(portalOverlay);
      }

      // Desktop (>= 768px): Pre-pin top blend + 4-Act pinned sequence
      mm.add("(min-width: 768px)", () => {
        const preTrigger = ScrollTrigger.create({
          trigger: cinema,
          start: "top 95%",
          end: "top top",
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyPrePinProgress(self.progress),
          onLeave: () => applyPrePinProgress(1),
          onEnterBack: (self) => applyPrePinProgress(self.progress),
          onLeaveBack: () => applyPrePinProgress(0),
        });

        portalTrigger = ScrollTrigger.create({
          trigger: cinema,
          start: "top top",
          end: "+=270%",
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.65,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyPortalProgress(self.progress),
          onLeave: () => applyPortalProgress(1),
          onEnterBack: (self) => applyPortalProgress(self.progress),
          onLeaveBack: () => {
            scrollExpandTarget = 0;
            scrollAutoOpen = false;
            tapToggleOverride = null;
            refreshOpen();
            applyPortalProgress(0);
          },
        });
        return () => {
          preTrigger.kill();
          portalTrigger = null;
        };
      });

      // Mobile (< 768px): sticky portal zoom-through after section centers cleanly
      mm.add("(max-width: 767.98px)", () => {
        portalTrigger = ScrollTrigger.create({
          trigger: cinema,
          start: "top 22%",
          end: "top -75%",
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => applyPortalProgress(self.progress),
          onLeave: () => applyPortalProgress(1),
          onEnterBack: (self) => applyPortalProgress(self.progress),
          onLeaveBack: () => applyPortalProgress(0),
        });
        if (mobCards.length) {
          gsap.set(mobCards, { opacity: 0, y: 18 });
          gsap.to(mobCards, {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stageListUl,
              start: "top 86%",
              once: true,
            },
          });
        }
        return () => {
          portalTrigger = null;
        };
      });

      // Gentle depth recede into dark Globe section below
      if (hasGlobeBelow && heroGrid) {
        gsap.fromTo(
          heroGrid,
          { y: 0, scale: 1, opacity: 1 },
          {
            y: -24,
            scale: 0.985,
            opacity: 0.32,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: cinema,
              start: "bottom 82%",
              end: "bottom 14%",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }

    // Visibility & Viewport observer for orbital beads
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          onScreen = entries[0] ? entries[0].isIntersecting : true;
          syncBeadsClock();
        },
        { rootMargin: "40px" }
      );
      io.observe(visualWrap);
    }

    document.addEventListener("visibilitychange", () => {
      pageVisible = !document.hidden;
      syncBeadsClock();
    });

    applyFrame();
    syncBeadsClock();
  }

  function initAll() {
    document.querySelectorAll("#intro2-section").forEach(initIntroSection);
  }

  window.__rlInitIntro2 = initAll;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
