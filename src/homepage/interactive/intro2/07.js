    const parallaxRingsFront = section.querySelector("#n3-parallax-rings-front");
    const orbitOpacityBack = section.querySelector("#n3-orbit-opacity-back");
    const orbitOpacityFront = section.querySelector("#n3-orbit-opacity-front");
    const shadowLayer = section.querySelector("#n3-shadow-layer");
    const restLayer = section.querySelector("#n3-rest-layer");
    const explodedLayer = section.querySelector("#n3-exploded-layer");
    const hintEl = section.querySelector("#n3-hint");
    const triggerBtn = section.querySelector("#n3-core-trigger");
    const tiltBoxes = section.querySelectorAll("[data-n3-tilt]");

    if (!visualWrap || !restSvg || !explodedSvg) return;

    buildDepthBackdrop(depthSvg);
    buildTechnicalBackdrop(techSvg);
    buildOrbitalSystem(orbitalSvg);
    buildParticles(particlesBackSvg, "back", !reduce);
    buildParticles(particlesFrontSvg, "front", !reduce);
    buildCoreShadow(shadowSvg);
    buildCoreObject(restSvg);
    const explodedCtrl = buildExplodedCore(explodedSvg);
    const connectors = buildConnectors(connectorsWrap);
    const deskCards = buildStageCards(stageCardsUl, stageListUl);

    initFloorSpotlight(section);

    // Smooth scroll for "See how it works" link
    const howBtn = section.querySelector("[data-n3-how-it-works]");
    if (howBtn) {
      howBtn.addEventListener("click", (e) => {
        const target =
          document.getElementById("wwd-section") ||
          document.getElementById("rl-solutions");
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        }
      });
    }

    // Detect surrounding homepage sections for seamless atmospheric blending
    const hasHeroAbove = Boolean(document.getElementById("hero"));
    const hasGlobeBelow = Boolean(document.querySelector(".rl-globe"));
    if (hasHeroAbove) section.classList.add("has-hero-above");
    if (hasGlobeBelow) section.classList.add("has-globe-below");

    let open = false;
    let scrollAutoOpen = false;
    let scrollExpandTarget = 0;
    let pointerHoverOpen = false;
    let tapToggleOverride = null;
    let hovered = null;
    let onScreen = true;
    let pageVisible = !document.hidden;
    let pointerType = "mouse";

    const springX = createSpring(55, 18, 0.9, 0);
    const springY = createSpring(55, 18, 0.9, 0);
    const springProg = createSpring(
      reduce ? 1200 : EXPLODE.spring.stiffness,
      reduce ? 80 : EXPLODE.spring.damping,
      EXPLODE.spring.mass,
      0
    );

    let rafId = 0;
    let lastTs = 0;
    let beadRafId = 0;
    let openStartedAt = 0;

    function syncBeadsClock() {
      const paused = open || !onScreen || !pageVisible || reduce;
      [particlesBackSvg, particlesFrontSvg].forEach((svg) => {
        if (!svg) return;
        try {
          if (paused && typeof svg.pauseAnimations === "function") svg.pauseAnimations();
          else if (!paused && typeof svg.unpauseAnimations === "function") svg.unpauseAnimations();
        } catch (err) {
          /* ignore */
        }
      });
    }

    function applyFrame() {
      const xv = springX.value;
      const yv = springY.value;
      const p = springProg.value;

      // Parallax
      const bx = xv * -MOTION.backdropParallax;
      const by = yv * -MOTION.backdropParallax;
      if (parallaxBackdrop) {
        parallaxBackdrop.style.transform = `translate3d(${bx.toFixed(2)}px, ${by.toFixed(2)}px, 0)`;
      }
      const rx = xv * MOTION.ringParallax;
      const ry = yv * MOTION.ringParallax;
      const ringTf = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
      if (parallaxRingsBack) parallaxRingsBack.style.transform = ringTf;
      if (parallaxRingsFront) parallaxRingsFront.style.transform = ringTf;

      // Tilt
      const rotY = xv * MOTION.tiltDegrees;
      const rotX = yv * -MOTION.tiltDegrees + p * 4;
      const tiltTf = `rotateX(${rotX.toFixed(3)}deg) rotateY(${rotY.toFixed(3)}deg)`;
      tiltBoxes.forEach((box) => {
        box.style.transform = tiltTf;
      });

      // Layer opacities
      const restOp = 1 - clamp(p / 0.04);
      const expOp = clamp(p / 0.03);
      const shadOp = 1 + (0.55 - 1) * clamp(p);
      const orbOp = 1 + (MOTION.orbitOpenOpacity - 1) * clamp(p / 0.6);
      const hintOp = 1 - clamp(p / 0.25);

      if (restLayer) restLayer.style.opacity = restOp.toFixed(3);
      if (explodedLayer) explodedLayer.style.opacity = expOp.toFixed(3);
      if (shadowLayer) shadowLayer.style.opacity = shadOp.toFixed(3);
      if (orbitOpacityBack) orbitOpacityBack.style.opacity = orbOp.toFixed(3);
      if (orbitOpacityFront) orbitOpacityFront.style.opacity = orbOp.toFixed(3);
      if (hintEl) hintEl.style.opacity = hintOp.toFixed(3);

      // Exploded plates
      explodedCtrl.update(p);

      // Connector hairlines visibility
      const connShow = clamp((p - 0.55) / 0.35);
      connectors.forEach((c) => {
        c.svg.style.opacity = connShow.toFixed(3);
      });

      // Floating stage cards opacity & horizontal ease
      const cardOp = clamp((p - 0.35) / 0.55);
      deskCards.forEach(({ card, dir }) => {
        const startX = -dir * STAGE_CARDS.restInset;
        const endX = dir * STAGE_CARDS.outward;
        const tx = startX + (endX - startX) * p;
        card.style.opacity = cardOp.toFixed(3);
        card.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;
      });
    }

    function tick(ts) {
      if (!lastTs) lastTs = ts;
      const dt = (ts - lastTs) / 1000;
      lastTs = ts;

      const a1 = stepSpring(springX, dt);
      const a2 = stepSpring(springY, dt);
      const a3 = stepSpring(springProg, dt);
      applyFrame();

      if (a1 || a2 || a3) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
        lastTs = 0;
      }
    }

    function kickSpring() {
      if (reduce) {
        springX.value = springX.target;
        springY.value = springY.target;
        springProg.value = springProg.target;
        applyFrame();
        return;
      }
      if (!rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    }

    function tickBeads(ts) {
      if (!open || reduce) {
        beadRafId = 0;
        connectors.forEach((c) => c.bead.setAttribute("opacity", "0"));
        return;
      }
      const elapsed = (ts - openStartedAt) / 1000;
      const show = clamp((springProg.value - 0.55) / 0.35);
      const dur = STAGE_CARDS.beadSeconds;
      const cycle = dur + 1.4;

      connectors.forEach((c) => {
        const delay = 0.5 + c.index * 0.25;
        const local = elapsed - delay;
        if (local < 0) {
          c.bead.setAttribute("opacity", "0");
          return;
        }
        const phase = local % cycle;
        if (phase > dur) {
          c.bead.setAttribute("opacity", "0");
          return;
        }
        const k = easeInOutQuad(phase / dur);
        const bx = c.nodeX + (c.plateX - c.nodeX) * k;
        const op = show * Math.sin(Math.PI * k);
        c.bead.setAttribute("cx", bx.toFixed(2));
        c.bead.setAttribute("opacity", op.toFixed(3));
      });

      beadRafId = requestAnimationFrame(tickBeads);
    }

    function setOpen(next) {
      if (open === next) return;
      open = next;
      springProg.target = open ? 1 : 0;
      triggerBtn.setAttribute("aria-expanded", open ? "true" : "false");
      stageCardsUl.setAttribute("aria-hidden", open ? "false" : "true");
      deskCards.forEach(({ card }) => card.classList.toggle("is-open", open));
      syncBeadsClock();
      kickSpring();

      if (open && !reduce) {
        openStartedAt = performance.now();
        if (!beadRafId) beadRafId = requestAnimationFrame(tickBeads);
      } else if (beadRafId) {
        cancelAnimationFrame(beadRafId);
        beadRafId = 0;
        connectors.forEach((c) => c.bead.setAttribute("opacity", "0"));
      }
    }

    function setHovered(idx) {
      if (hovered === idx) return;
      hovered = idx;
      deskCards.forEach(({ card }, i) => {
        card.classList.toggle("n3-stage-card-lit", hovered === i);
      });
      connectors.forEach((c, i) => {
        const lit = hovered === i;
        c.litLine.setAttribute("opacity", lit ? "0.9" : "0");
        c.haloCircle.setAttribute("opacity", lit || c.main ? "0.22" : "0.12");
      });
    }

    function refreshOpen() {
      const next =
        tapToggleOverride !== null
          ? tapToggleOverride
          : pointerHoverOpen || scrollAutoOpen;
      setOpen(next);
      if (tapToggleOverride === null && !pointerHoverOpen && !scrollAutoOpen) {
        springProg.target = scrollExpandTarget;
        kickSpring();
      }
    }

    // Bind card hover
    deskCards.forEach(({ card }, i) => {
      card.addEventListener("pointerenter", (e) => {
        if (e.pointerType === "mouse") {
          setHovered(i);
          if (!reduce) {
            pointerHoverOpen = true;
            refreshOpen();
          }
        }
      });
      card.addEventListener("pointerleave", () => {
        setHovered(null);
      });
    });

    // Bind visual container pointer tilt & exit
    visualWrap.addEventListener("pointermove", (e) => {
      if (reduce || e.pointerType !== "mouse") return;
      const box = visualWrap.getBoundingClientRect();
      springX.target = ((e.clientX - box.left) / box.width - 0.5) * 2;
      springY.target = ((e.clientY - box.top) / box.height - 0.5) * 2;
      kickSpring();
    });

    visualWrap.addEventListener("pointerleave", () => {
      springX.target = 0;
      springY.target = 0;
      setHovered(null);
      pointerHoverOpen = false;
      refreshOpen();
      kickSpring();
    });

    // Bind core trigger button
    triggerBtn.addEventListener("pointerdown", (e) => {
      pointerType = e.pointerType || "mouse";
    });
    triggerBtn.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse" && !reduce) {
        pointerHoverOpen = true;
        refreshOpen();
      }
    });
    triggerBtn.addEventListener("click", (e) => {
      if (e.detail === 0 || pointerType !== "mouse") {
        tapToggleOverride = !open;
        refreshOpen();
      }
    });
    triggerBtn.addEventListener("blur", () => {
      tapToggleOverride = null;
      pointerHoverOpen = false;
      refreshOpen();
    });

    // Scroll-choreographed 4-Act Coast-style zoom, resting beat & scroll expansion
    const cinema = section.closest("#n3-scroll-cinema");
