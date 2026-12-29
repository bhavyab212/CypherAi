    const portalOverlay = cinema ? cinema.querySelector("#n3-portal-overlay") : null;
    const portalSvg = cinema ? cinema.querySelector("#n3-portal-svg") : null;
    const portalGroup = cinema ? cinema.querySelector("#n3-portal-group") : null;
    const portalWord = cinema ? cinema.querySelector("#n3-portal-word") : null;
    const portalHole = cinema ? cinema.querySelector("#n3-portal-hole") : null;
    const portalCue = cinema ? cinema.querySelector("#n3-portal-cue") : null;

    if (!reduce && hasHeroAbove && cinema && portalOverlay && portalSvg && portalGroup && portalWord && portalHole && window.gsap && window.ScrollTrigger) {
      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      cinema.classList.add("has-portal-motion");
      section.classList.add("in-portal", "has-scroll-motion");

      const copyEl = section.querySelector(".n3-copy");
      const supportEl = section.querySelector(".n3-support");
      const heroGrid = section.querySelector(".n3-hero-grid");
      const mobCards = section.querySelectorAll(".n3-stage-list .n3-stage-card");
      const portalCenter = { cx: 655, cy: 450 };
      const measureCanvas = document.createElement("canvas");
      const measureCtx = measureCanvas.getContext("2d");

      function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
      }

      function easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      function measurePortalGlyph() {
        const vw = portalOverlay.clientWidth || window.innerWidth || 1440;
        const vh = portalOverlay.clientHeight || window.innerHeight || 900;
        const fontSize = Math.min(Math.max(vw * 0.145, 58), 235);

        portalSvg.setAttribute("viewBox", `0 0 ${vw} ${vh}`);
        portalWord.style.fontSize = `${fontSize.toFixed(2)}px`;

        let baselineY = vh * 0.5 + fontSize * 0.34;
        let oCenterY = vh * 0.5;
        let oInkW = fontSize * 0.56;
        let oInkH = fontSize * 0.56;

        if (measureCtx) {
          measureCtx.font = `700 ${fontSize}px Onest, Inter, ui-sans-serif, sans-serif`;
          const wm = measureCtx.measureText("Automate");
          const om = measureCtx.measureText("o");
          if (wm && wm.actualBoundingBoxAscent > 0) {
            baselineY = vh * 0.5 + (wm.actualBoundingBoxAscent - wm.actualBoundingBoxDescent) * 0.5;
          }
          if (om && om.actualBoundingBoxAscent > 0) {
            oInkH = om.actualBoundingBoxAscent + om.actualBoundingBoxDescent;
            oInkW =
              om.actualBoundingBoxLeft !== undefined && om.actualBoundingBoxRight !== undefined
                ? om.actualBoundingBoxLeft + om.actualBoundingBoxRight
                : oInkH;
            oCenterY = baselineY - (om.actualBoundingBoxAscent - om.actualBoundingBoxDescent) * 0.5;
          }
        }

        portalWord.setAttribute("x", (vw / 2).toFixed(2));
        portalWord.setAttribute("y", baselineY.toFixed(2));

        try {
          const box = portalWord.getExtentOfChar(3); // 'o' in "Automate"
          if (box && box.width > 0) {
            portalCenter.cx = box.x + box.width * 0.5;
            portalCenter.cy = oCenterY;
            const inkW = Math.min(box.width, oInkW || box.width);
            portalHole.setAttribute("cx", portalCenter.cx.toFixed(2));
            portalHole.setAttribute("cy", portalCenter.cy.toFixed(2));
            portalHole.setAttribute("rx", (inkW * 0.35).toFixed(2));
            portalHole.setAttribute("ry", (oInkH * 0.36).toFixed(2));
          }
        } catch (err) {
          /* ignore before layout */
        }
      }

      let prePinProgress = 0;

      function applyPrePinProgress(p) {
        prePinProgress = clamp(p);
        const edgeOp = clamp((prePinProgress - 0.85) / 0.15);
        portalOverlay.style.setProperty("--n3-edge-op", edgeOp.toFixed(3));
        const wordOp = 0.25 + 0.75 * easeOutCubic(prePinProgress);
        portalWord.setAttribute("opacity", wordOp.toFixed(3));
        const wordS = 0.94 + 0.06 * easeOutCubic(prePinProgress);
        const cx = portalCenter.cx;
        const cy = portalCenter.cy;
        // Apply arrival zoom only while at pin start (pinProgress === 0)
        if (!portalTrigger || portalTrigger.progress <= 0.001) {
          portalGroup.setAttribute(
            "transform",
            `translate(${cx.toFixed(2)} ${cy.toFixed(2)}) scale(${wordS.toFixed(4)}) translate(${(-cx).toFixed(2)} ${(-cy).toFixed(2)})`
          );
          if (portalCue) {
            portalCue.style.opacity = easeOutCubic(prePinProgress).toFixed(3);
            portalCue.style.transform = `translateX(-50%) translateY(${((1 - prePinProgress) * 8).toFixed(1)}px)`;
          }
        }
        section.style.opacity = easeOutCubic(clamp((prePinProgress - 0.12) / 0.78)).toFixed(3);
      }

      function applyPortalProgress(p) {
        const prog = clamp(p);
        const isDesktop = window.innerWidth >= 768;

        if (isDesktop) {
          // Ensure edge feather closes cleanly once pinned
          if (prog > 0.005) {
            portalOverlay.style.setProperty("--n3-edge-op", "1");
            portalWord.setAttribute("opacity", "1");
            section.style.opacity = "1";
          }

          // Act 1 (0.00 -> 0.36): Coast zoom-through 'o' + sharpen into resting core
          const cueT = clamp(prog / 0.09);
          if (portalCue) {
            const baseCue = prePinProgress > 0.01 ? 1 : 0;
            portalCue.style.opacity = (baseCue * (1 - cueT)).toFixed(3);
            portalCue.style.transform = `translateX(-50%) translateY(${(cueT * 10).toFixed(1)}px)`;
          }

          const zt = clamp(prog / 0.34);
          const portalScale =
            prog <= 0.001
              ? 0.94 + 0.06 * easeOutCubic(prePinProgress)
              : Math.pow(75, Math.pow(zt, 1.55));
          const cx = portalCenter.cx;
          const cy = portalCenter.cy;
          portalGroup.setAttribute(
            "transform",
            `translate(${cx.toFixed(2)} ${cy.toFixed(2)}) scale(${portalScale.toFixed(4)}) translate(${(-cx).toFixed(2)} ${(-cy).toFixed(2)})`
          );

          const overlayOp = 1 - clamp((prog - 0.25) / 0.11);
          portalOverlay.style.opacity = overlayOp.toFixed(3);
          portalOverlay.style.visibility = prog >= 0.38 ? "hidden" : "visible";

          // Underlying section sharpens into resting state by prog = 0.35
          const sharpenT = easeOutCubic(clamp(prog / 0.35));
          const secScale = 0.82 + 0.18 * sharpenT;
          const secBlur = 22 * (1 - sharpenT);
          const secXPct = -20 * (1 - sharpenT);

          // Act 2 (0.25 -> 0.44): Editorial settle into crisp resting core
          const restBeat = easeOutCubic(clamp((prog - 0.25) / 0.19));
          if (copyEl || supportEl) {
            const copyY = (1 - restBeat) * 14;
            const copyTransform = restBeat >= 0.999 ? "none" : `translate3d(0, ${copyY.toFixed(2)}px, 0)`;
            if (copyEl) copyEl.style.transform = copyTransform;
            if (supportEl) supportEl.style.transform = copyTransform;
          }
          const visSettleScale = 0.975 + 0.025 * restBeat;
          const visSettleY = (1 - restBeat) * 14;
          visualWrap.style.transform =
            restBeat >= 0.999
              ? "none"
              : `translate3d(0, ${visSettleY.toFixed(2)}px, 0) scale(${visSettleScale.toFixed(4)})`;

          section.style.transform =
            sharpenT >= 0.999
              ? "none"
              : `translate3d(${secXPct.toFixed(2)}%, 0, 0) scale(${secScale.toFixed(4)})`;
          section.style.filter = secBlur < 0.15 ? "none" : `blur(${secBlur.toFixed(2)}px)`;

          // Hold clean resting 3-slab core (0.35 -> 0.58), then spring-expand into 5 layers (>= 0.58)
          scrollExpandTarget = 0;
          if (prog >= 0.58 && !scrollAutoOpen) {
            scrollAutoOpen = true;
            refreshOpen();
          } else if (prog < 0.52 && scrollAutoOpen) {
            scrollAutoOpen = false;
            tapToggleOverride = null;
            refreshOpen();
          } else if (!scrollAutoOpen && !pointerHoverOpen && tapToggleOverride === null) {
            springProg.target = 0;
            kickSpring();
          }

          // Act 4 (0.88 -> 1.00): Fade in bottom dark bridge right before unpinning into .rl-globe
          const exitFade = clamp((prog - 0.88) / 0.12);
          section.style.setProperty("--n3-exit-fade", exitFade.toFixed(3));
        } else {
          // Mobile (< 768px): clean sticky portal zoom & sharpen without clipping stacked cards
          portalOverlay.style.setProperty("--n3-edge-op", "1");
          portalWord.setAttribute("opacity", "1");
          section.style.opacity = "1";
          section.style.setProperty("--n3-exit-fade", "1");

          const cueT = clamp(prog / 0.16);
          if (portalCue) {
            portalCue.style.opacity = (1 - cueT).toFixed(3);
            portalCue.style.transform = `translateX(-50%) translateY(${(cueT * 10).toFixed(1)}px)`;
          }

          const zt = clamp(prog / 0.85);
          const portalScale = Math.pow(75, Math.pow(zt, 1.55));
          const cx = portalCenter.cx;
          const cy = portalCenter.cy;
          portalGroup.setAttribute(
            "transform",
            `translate(${cx.toFixed(2)} ${cy.toFixed(2)}) scale(${portalScale.toFixed(4)}) translate(${(-cx).toFixed(2)} ${(-cy).toFixed(2)})`
          );

          const overlayOp = 1 - clamp((prog - 0.72) / 0.16);
          portalOverlay.style.opacity = overlayOp.toFixed(3);
          portalOverlay.style.visibility = prog >= 0.96 ? "hidden" : "visible";

          const st = easeOutCubic(clamp(prog / 0.86));
          const secScale = 0.9 + 0.1 * st;
          const secBlur = 16 * (1 - st);
          section.style.transform = st >= 0.999 ? "none" : `scale(${secScale.toFixed(4)})`;
          section.style.filter = secBlur < 0.15 ? "none" : `blur(${secBlur.toFixed(2)}px)`;
        }
      }

      let portalTrigger = null;
      const mm = gsap.matchMedia();

      measurePortalGlyph();
      applyPrePinProgress(0);
      applyPortalProgress(0);

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          measurePortalGlyph();
          applyPrePinProgress(prePinProgress);
          applyPortalProgress(portalTrigger ? portalTrigger.progress : 0);
        });
      }

      if ("ResizeObserver" in window) {
        const portalRo = new ResizeObserver(() => {
          measurePortalGlyph();
          applyPrePinProgress(prePinProgress);
          applyPortalProgress(portalTrigger ? portalTrigger.progress : 0);
