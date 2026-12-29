      case "Google Sheets":
        return `<svg class="n3-app-logo" viewBox="0 0 74 100" aria-hidden="true"><defs><path id="${uid}shA" fill="#fff" d="M45.398 1.43H7.867c-3.643 0-6.623 2.98-6.623 6.624v83.893c0 3.642 2.98 6.623 6.623 6.623h57.4c3.643 0 6.624-2.98 6.624-6.623V27.923z"/></defs><mask id="${uid}shM" width="71" height="98" x="1" y="1" maskUnits="userSpaceOnUse" style="mask-type:alpha"><use href="#${uid}shA"/></mask><g fill="none"><g mask="url(#${uid}shM)"><path fill="#0f9d58" d="M45.398 1.43H7.867c-3.643 0-6.623 2.98-6.623 6.624v83.893c0 3.642 2.98 6.623 6.623 6.623h57.4c3.643 0 6.624-2.98 6.624-6.623V27.923L56.436 16.884z"/></g><g mask="url(#${uid}shM)"><path fill="#f1f1f1" d="M18.905 48.896v32.012H54.23V48.896zM34.36 76.493H23.321v-5.52h11.038zm0-8.831H23.321v-5.52h11.038zm0-8.831H23.321v-5.52h11.038zm15.454 17.662H38.775v-5.52h11.038zm0-8.831H38.775v-5.52h11.038zm0-8.831H38.775v-5.52h11.038z"/></g><g mask="url(#${uid}shM)"><path fill="url(#${uid}shG2)" d="m47.335 25.986l24.556 24.55V27.922z"/></g><g mask="url(#${uid}shM)"><path fill="#87ceac" d="M45.398 1.43V21.3a6.62 6.62 0 0 0 6.623 6.623h19.87z"/></g><g mask="url(#${uid}shM)"><path fill="#fff" fill-opacity=".2" d="M7.867 1.43c-3.643 0-6.623 2.98-6.623 6.624v.551c0-3.642 2.98-6.623 6.623-6.623h37.531V1.43z"/></g><g mask="url(#${uid}shM)"><path fill="#263238" fill-opacity=".2" d="M65.267 98.018h-57.4c-3.643 0-6.623-2.98-6.623-6.623v.552c0 3.642 2.98 6.623 6.623 6.623h57.4c3.643 0 6.624-2.98 6.624-6.623v-.552c0 3.642-2.98 6.623-6.624 6.623"/></g><g mask="url(#${uid}shM)"><path fill="#263238" fill-opacity=".1" d="M52.021 27.923a6.62 6.62 0 0 1-6.623-6.623v.552a6.62 6.62 0 0 0 6.623 6.623h19.87v-.552z"/></g><path fill="url(#${uid}shG1)" d="M45.398 1.43H7.867c-3.643 0-6.623 2.98-6.623 6.624v83.893c0 3.642 2.98 6.623 6.623 6.623h57.4c3.643 0 6.624-2.98 6.624-6.623V27.923z"/><defs><radialGradient id="${uid}shG1" cx="0" cy="0" r="1" gradientTransform="translate(3.482 3.361)scale(113.917)" gradientUnits="userSpaceOnUse"><stop stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><linearGradient id="${uid}shG2" x1="59.614" x2="59.614" y1="28.093" y2="50.539" gradientUnits="userSpaceOnUse"><stop stop-color="#263238" stop-opacity=".2"/><stop offset="1" stop-color="#263238" stop-opacity=".02"/></linearGradient></defs></g></svg>`;
      case "Google Analytics":
        return '<svg class="n3-app-logo" viewBox="0 0 256 284" aria-hidden="true"><path fill="#f9ab00" d="M256.003 247.933a35.224 35.224 0 0 1-39.376 35.161c-18.044-2.67-31.266-18.371-30.826-36.606V36.845C185.365 18.591 198.62 2.881 216.687.24a35.22 35.22 0 0 1 39.316 35.16z"/><path fill="#e37400" d="M35.101 213.193c19.386 0 35.101 15.716 35.101 35.101c0 19.386-15.715 35.101-35.101 35.101S0 267.68 0 248.295s15.715-35.102 35.101-35.102m92.358-106.387c-19.477 1.068-34.59 17.406-34.137 36.908v94.285c0 25.588 11.259 41.122 27.755 44.433a35.16 35.16 0 0 0 42.146-34.56V142.089a35.22 35.22 0 0 0-35.764-35.282"/></svg>';
      default:
        return "";
    }
  }

  function renderAppLogos(stage, tiles, uid) {
    return (
      `<div class="n3-stage-apps${tiles ? " is-tiles" : ""}">` +
      stage.apps
        .map((app) => {
          const svg = appLogoSvg(app, `${uid}-${app.replace(/\s+/g, "")}`);
          return tiles ? `<span class="n3-app-tile">${svg}</span>` : svg;
        })
        .join("") +
      `<span class="sr-only">Works with ${stage.apps.join(", ")}</span></div>`
    );
  }

  function renderStageCardBody(index, uid) {
    const stage = STAGES[index];
    const main = Boolean(stage.main);
    const num = String(index + 1).padStart(2, "0");
    return (
      `<div class="n3-stage-body">` +
      `<span class="n3-stage-num">${num}</span>` +
      `<div class="n3-stage-head${main ? " is-main" : ""}">` +
      `<p class="n3-stage-title">${stage.title}</p>` +
      (main ? `<span class="n3-main-tag">Main layer</span>` : "") +
      `</div>` +
      (stage.icon ? `<span class="n3-stage-icon-slot">${stageIconSvg(stage.icon)}</span>` : "") +
      `<div class="n3-stage-items-wrap${main ? " is-main" : ""}">` +
      `<p class="n3-stage-items">${stage.items.join(" &middot; ")}</p>` +
      (main ? renderAppLogos(stage, true, uid) : "") +
      `</div>` +
      (!main ? renderAppLogos(stage, false, uid) : "") +
      `</div>`
    );
  }

  function buildStageCards(ulDesk, ulMob) {
    const deskCards = [];
    ulDesk.innerHTML = "";
    ulMob.innerHTML = "";

    STAGES.forEach((stage, i) => {
      const { edge, width } = STAGE_CARDS[stage.side];
      const left = stage.side === "left" ? edge : 100 - edge - width;
      const topPct = `${(cornerY(i) / ARTBOARD) * 100}%`;

      const liDesk = document.createElement("li");
      liDesk.className = "n3-stage-li";
      liDesk.style.top = topPct;
      liDesk.style.left = `${left}%`;
      liDesk.style.width = `${width}%`;

      const card = document.createElement("div");
      card.className = "n3-stage-card";
      card.innerHTML = renderStageCardBody(i, `d${i}`);
      liDesk.appendChild(card);
      ulDesk.appendChild(liDesk);
      deskCards.push({ card, dir: stage.side === "left" ? -1 : 1 });

      const liMob = document.createElement("li");
      liMob.className = "n3-stage-card";
      liMob.innerHTML = renderStageCardBody(i, `m${i}`);
      ulMob.appendChild(liMob);
    });

    return deskCards;
  }

  function buildConnectors(wrap) {
    wrap.innerHTML = "";
    return STAGES.map((stage, i) => {
      const { edge, width } = STAGE_CARDS[stage.side];
      const cardEdge = stage.side === "left" ? (edge + width) * 10 : (100 - edge - width) * 10;
      const plate = tipX(i, stage.side);
      const y = cornerY(i);
      const dir = stage.side === "right" ? 1 : -1;
      const plateX = plate + dir * 7;
      const nodeX = cardEdge - dir * 10;
      const main = Boolean(stage.main);

      const litLine = el("line", {
        x1: plateX,
        x2: nodeX,
        y1: y,
        y2: y,
        stroke: ORANGE,
        "stroke-width": "1.2",
        opacity: "0",
        style: "transition: opacity 250ms ease",
      });
      const haloCircle = el("circle", {
        cx: nodeX,
        cy: y,
        r: main ? "10" : "8",
        fill: ORANGE,
        opacity: main ? "0.22" : "0.12",
        style: "transition: opacity 250ms ease",
      });
      const bead = el("circle", {
        cx: nodeX,
        cy: y,
        r: "2.6",
        fill: ORANGE,
        opacity: "0",
      });

      const svg = el("svg", {
        "aria-hidden": "true",
        viewBox: `0 0 ${ARTBOARD} ${ARTBOARD}`,
        class: "n3-connector-svg",
        style: "opacity: 0",
      }, [
        el("line", { x1: plateX, x2: nodeX, y1: y, y2: y, stroke: "#CFCAC1", "stroke-width": "1" }),
        litLine,
        el("circle", { cx: plateX, cy: y, r: "2.6", fill: "#A8A399" }),
        haloCircle,
        el("circle", { cx: nodeX, cy: y, r: "3.6", fill: ORANGE }),
        bead,
      ]);

      wrap.appendChild(svg);
      return { svg, litLine, haloCircle, bead, nodeX, plateX, main, index: i };
    });
  }

  function createSpring(stiffness, damping, mass, initial = 0) {
    return { value: initial, target: initial, vel: 0, stiffness, damping, mass };
  }

  function stepSpring(s, dt) {
    const step = 1 / 120;
    let remaining = Math.min(dt, 0.05);
    while (remaining > 0) {
      const h = Math.min(remaining, step);
      const force = -s.stiffness * (s.value - s.target) - s.damping * s.vel;
      const acc = force / s.mass;
      s.vel += acc * h;
      s.value += s.vel * h;
      remaining -= h;
    }
    const settled = Math.abs(s.value - s.target) < 0.0005 && Math.abs(s.vel) < 0.0005;
    if (settled) {
      s.value = s.target;
      s.vel = 0;
    }
    return !settled;
  }

  function easeInOutQuad(t) {
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function initFloorSpotlight(section) {
    const floorWrap = section.querySelector("#n3-floor-wrap");
    const spot = section.querySelector("#n3-floor-spot");
    const lit = section.querySelector("#n3-floor-lit");
    if (!floorWrap || !spot || !lit) return;

    const SPOT = 340;
    const resize = new ResizeObserver(([entry]) => {
      lit.style.width = `${entry.contentRect.width}px`;
      lit.style.height = `${entry.contentRect.height}px`;
    });
    resize.observe(section);

    let frame = 0;
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = section.getBoundingClientRect();
        const x = e.clientX - box.left - SPOT / 2;
        const y = e.clientY - box.top - SPOT / 2;
        spot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        lit.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
        floorWrap.dataset.spot = "on";
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      floorWrap.dataset.spot = "off";
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }

  function initIntroSection(section) {
    if (!section || section.__n3Init) return;
    section.__n3Init = true;

    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const visualWrap = section.querySelector("#n3-visual-wrap");
    const depthSvg = section.querySelector("#n3-depth-backdrop");
    const techSvg = section.querySelector("#n3-technical-backdrop");
    const orbitalSvg = section.querySelector("#n3-orbital-system");
    const particlesBackSvg = section.querySelector("#n3-particles-back");
    const particlesFrontSvg = section.querySelector("#n3-particles-front");
    const shadowSvg = section.querySelector("#n3-core-shadow");
    const restSvg = section.querySelector("#n3-core-object");
    const explodedSvg = section.querySelector("#n3-exploded-core");
    const connectorsWrap = section.querySelector("#n3-connectors-wrap");
    const stageCardsUl = section.querySelector("#n3-stage-cards");
    const stageListUl = section.querySelector("#n3-stage-list");

    const parallaxBackdrop = section.querySelector("#n3-parallax-backdrop");
    const parallaxRingsBack = section.querySelector("#n3-parallax-rings-back");
