      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      section.classList.add("rl-deck--reduced");
      return;
    }

    let targetProgress = 0;
    let springPos = 0;
    let springVel = 0;
    let rafId = 0;
    let lastTime = 0;
    let scrollTrig = null;

    function applyFrame(p) {
      const isNarrow = window.innerWidth < 640;
      const peekStepY = isNarrow ? 4.2 : 5.0; // svh peek offset per stacked card

      for (let i = 0; i < N; i++) {
        const el = cards[i];
        const diff = p - i;

        let ty = 0;
        let sc = 1;
        let rx = 0;
        let bl = 0;
        let op = 1;

        if (diff < 0) {
          // Card approaching from below: leans forward toward viewer and sharpens as diff -> 0
          const u = clamp(-diff, 0, 1);
          ty = 108 * u;
          sc = 1 - 0.1 * u;
          rx = -30 * u;
          bl = 12 * u;
          op = u >= 0.995 ? 0 : 1;
        } else if (diff > 0) {
          // Card sinking into the deck above: staggered up to 3 cards deep
          const d = Math.min(diff, 3);
          ty = -peekStepY * d;
          sc = 1 - 0.05 * d;
          rx = 5 * d;
          bl = 1.1 * d;
          op = diff > 3 ? Math.max(0, 1 - (diff - 3) * 1.4) : 1;
        }

        if (Math.abs(diff) < 0.0008) {
          el.style.transform = "none";
          el.style.filter = "blur(0px)";
          el.style.opacity = "1";
        } else {
          el.style.transform = `translateY(${ty.toFixed(3)}svh) scale(${sc.toFixed(5)}) rotateX(${rx.toFixed(3)}deg)`;
          el.style.filter = `blur(${bl.toFixed(2)}px)`;
          el.style.opacity = op.toFixed(3);
        }

        const isActive = Math.abs(diff) < 0.45;
        const isPeeking = diff >= 0.45 && diff <= 3.1;
        el.dataset.peeking = isPeeking ? "true" : "false";
        el.style.pointerEvents = isActive || isPeeking ? "auto" : "none";
      }
    }

    function tick(now) {
      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      // Critically-damped physical spring (stiffness 140, damping 24)
      const force = (targetProgress - springPos) * 140 - springVel * 24;
      springVel += force * dt;
      springPos += springVel * dt;

      if (
        Math.abs(targetProgress - springPos) < 0.0003 &&
        Math.abs(springVel) < 0.0005
      ) {
        springPos = targetProgress;
        springVel = 0;
        applyFrame(springPos);
        rafId = 0;
        lastTime = 0;
        return;
      }

      applyFrame(springPos);
      rafId = window.requestAnimationFrame(tick);
    }

    function ensureLoop() {
      if (!rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    // Paint initial Card 0 centered, sharp, flat immediately
    applyFrame(0);

    // Click any peeking card above to glide back to it cleanly
    cards.forEach((card, idx) => {
      card.addEventListener("click", (e) => {
        if (card.dataset.peeking !== "true") return;
        if (e.target.closest(".rl-deck__badge")) return;
        e.preventDefault();
        if (!scrollTrig) return;
        const destY =
          scrollTrig.start +
          (scrollTrig.end - scrollTrig.start) * (idx / (N - 1));
        if (window.lenis && typeof window.lenis.scrollTo === "function") {
          window.lenis.scrollTo(destY);
        } else {
          window.scrollTo({ top: destY, behavior: "smooth" });
        }
      });
    });

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (gsap && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      const isPhone =
        window.matchMedia && window.matchMedia("(max-width: 809.98px)").matches;
      const perStep = isPhone ? 75 : 92;

      scrollTrig = ScrollTrigger.create({
        trigger: pinEl,
        start: "top top",
        end: "+=" + (N - 1) * perStep + "%",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        onUpdate: function (self) {
          targetProgress = self.progress * (N - 1);
          ensureLoop();
        },
      });
      ScrollTrigger.refresh();
    } else {
      // Fallback if ScrollTrigger is absent: bind native scroll over a taller wrapper
      section.style.minHeight = N * 92 + "svh";
      pinEl.style.position = "sticky";
      pinEl.style.top = "0";
      window.addEventListener(
        "scroll",
        () => {
          const rect = section.getBoundingClientRect();
          const maxScroll = Math.max(1, section.offsetHeight - window.innerHeight);
          const prog = clamp(-rect.top / maxScroll, 0, 1);
          targetProgress = prog * (N - 1);
          ensureLoop();
        },
        { passive: true }
      );
    }
  }

  window.__rlInitSolutions = init;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
