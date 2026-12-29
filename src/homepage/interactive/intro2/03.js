    const floor = { ...BASE, top: BASE.top + BASE.depth + 30 };
    svg.replaceChildren(
      el("defs", {}, [
        el("filter", { id: "n3-shadow-lg", x: "-30%", y: "-30%", width: "160%", height: "160%" }, [
          el("feGaussianBlur", { stdDeviation: "26" }),
        ]),
        el("filter", { id: "n3-shadow-md", x: "-30%", y: "-30%", width: "160%", height: "160%" }, [
          el("feGaussianBlur", { stdDeviation: "9" }),
        ]),
      ]),
      el("path", { d: topPath(floor, -14), fill: "#8A8377", opacity: "0.2", filter: "url(#n3-shadow-lg)" }),
      el("path", { d: topPath(floor, 6), fill: "#5D574D", opacity: "0.22", filter: "url(#n3-shadow-md)" })
    );
  }

  function buildCoreObject(svg) {
    const p = "n3-rest";
    const seam = { half: MID.half - 2, radius: MID.radius - 2, top: MID.top + MID.depth - 1, depth: SEAM_GAP + 1 };
    const spillDy = BASE.top - MID.top;
    svg.replaceChildren(
      coreDefs(p),
      slabBody(BASE, p),
      slabTop(BASE, p, 10),
      panelLine(BASE, "left", 0.3),
      panelLine(BASE, "right", 0.3),
      faceMark(BASE, "right", 0.5, 0.62, 4.5, 4.5, `url(#${p}-slot)`, false, p),
      faceMark(BASE, "right", 0.58, 0.62, 4.5, 4.5, `url(#${p}-slot)`, false, p),
      faceMark(BASE, "right", 0.66, 0.62, 4.5, 4.5, `url(#${p}-slot)`, false, p),
      faceMark(BASE, "left", 0.32, 0.62, 4.5, 4.5, `url(#${p}-slot)`, false, p),
      faceMark(BASE, "left", 0.4, 0.62, 4.5, 4.5, `url(#${p}-slot)`, false, p),
      el("g", { class: "n3-seam-pulse" }, [
        el("path", { d: topPath(MID, 4, CX, spillDy), fill: ORANGE, opacity: "0.24", filter: `url(#${p}-blur-spill)` }),
        el("path", { d: bodyPath(seam), fill: ORANGE, opacity: "0.6", filter: `url(#${p}-blur-glow)` }),
      ]),
      el("path", { d: bodyPath(seam), fill: `url(#${p}-seam)` }),
      slabBody(MID, p),
      slabTop(MID, p, 11),
      panelLine(MID, "left", 0.78),
      panelLine(MID, "right", 0.78),
      faceMark(MID, "left", 0.62, 0.42, 34, 7.5, `url(#${p}-slot)`, false, p),
      faceMark(MID, "left", 0.34, 0.42, 5, 5, `url(#${p}-slot)`, false, p),
      faceMark(MID, "left", 0.42, 0.42, 5, 5, `url(#${p}-slot)`, false, p),
      faceMark(MID, "right", 0.44, 0.42, 5, 5, `url(#${p}-slot)`, false, p),
      faceMark(MID, "right", 0.52, 0.42, 5, 5, `url(#${p}-slot)`, false, p),
      faceMark(MID, "right", 0.68, 0.42, 22, 4.5, `url(#${p}-slot)`, false, p),
      el("g", { class: "n3-seam-pulse" }, [faceMark(MID, "left", 0.2, 0.42, 7, 2.6, ORANGE, true, p)]),
      fastener(MID, 0, -MID.half + 28, p),
      fastener(MID, -MID.half + 28, 0, p),
      fastener(MID, MID.half - 28, 0, p),
      fastener(MID, 0, MID.half - 28, p),
      slabBody(CAP, p),
      slabTop(CAP, p),
      el("path", { d: topPath(CAP, 19), fill: `url(#${p}-inlay)`, stroke: "#DDD9D1", "stroke-width": "1.2" }),
      el("path", { d: topPath(CAP, 20.5), fill: "none", stroke: "#fff", "stroke-width": "1", opacity: "0.9" }),
      coreLogo(CX, CAP.top, p)
    );
  }

  function buildExplodedCore(svg) {
    const p = "n3-exp";
    const seam = { half: MID.half - 2, radius: MID.radius - 2, top: MID.top + MID.depth - 1, depth: SEAM_GAP + 1 };

    const inlay = (slab) => [
      el("path", { d: topPath(slab, 19), fill: `url(#${p}-inlay)`, stroke: "#DDD9D1", "stroke-width": "1.2" }),
      el("path", { d: topPath(slab, 20.5), fill: "none", stroke: "#fff", "stroke-width": "1", opacity: "0.9" }),
    ];

    const strongGlowPath = el("path", {
      d: bodyPath(seam),
      fill: ORANGE,
      filter: `url(#${p}-blur-glow)`,
      opacity: "0",
    });

    const aiSpill = el("circle", { r: "86", fill: ORANGE, filter: `url(#${p}-blur-spill)`, opacity: "0" });
    const aiRim = el("circle", { r: "56", fill: "none", stroke: ORANGE, "stroke-width": "1.4", opacity: "0" });
    const aiHalo = el("circle", { r: "38", fill: "none", stroke: ORANGE, "stroke-width": "1", "stroke-dasharray": "3 6", opacity: "0" });
    const aiDot = el("circle", { r: "9", fill: ORANGE, opacity: "0" });

    const aiEmphasis = el("g", { transform: `translate(${CX} ${MID.top}) matrix(${FACE_MATRIX.top} 0 0)` }, [
      aiSpill,
      aiRim,
      aiHalo,
      aiDot,
    ]);

    const plateContents = [
      [
        slabBody(PLATE_SLABS[0], p),
        slabTop(PLATE_SLABS[0], p, 10),
        plateNumber(PLATE_SLABS[0], 1, false),
        faceMark(BASE, "right", 0.5, 0.62, 4.5, 4.5, `url(#${p}-slot)`, false, p),
        faceMark(BASE, "right", 0.58, 0.62, 4.5, 4.5, `url(#${p}-slot)`, false, p),
        faceMark(BASE, "right", 0.66, 0.62, 4.5, 4.5, `url(#${p}-slot)`, false, p),
        faceMark(BASE, "left", 0.32, 0.62, 4.5, 4.5, `url(#${p}-slot)`, false, p),
        faceMark(BASE, "left", 0.4, 0.62, 4.5, 4.5, `url(#${p}-slot)`, false, p),
      ],
      [
        slabBody(PLATE_SLABS[1], p),
        slabTop(PLATE_SLABS[1], p, 10),
        plateNumber(PLATE_SLABS[1], 2, false),
        panelLine(BASE, "left", 0.3),
        panelLine(BASE, "right", 0.3),
      ],
      [
        el("g", { class: "n3-seam-pulse" }, [
          el("path", { d: topPath(MID, 4, CX, BASE.top - MID.top), fill: ORANGE, opacity: "0.24", filter: `url(#${p}-blur-spill)` }),
          el("path", { d: bodyPath(seam), fill: ORANGE, opacity: "0.6", filter: `url(#${p}-blur-glow)` }),
        ]),
        strongGlowPath,
        el("path", { d: bodyPath(seam), fill: `url(#${p}-seam)` }),
        slabBody(MID, p),
        slabTop(MID, p, 11),
        plateNumber(MID, 3, true),
        panelLine(MID, "left", 0.78),
        panelLine(MID, "right", 0.78),
        faceMark(MID, "left", 0.62, 0.42, 34, 7.5, `url(#${p}-slot)`, false, p),
        faceMark(MID, "left", 0.34, 0.42, 5, 5, `url(#${p}-slot)`, false, p),
        faceMark(MID, "left", 0.42, 0.42, 5, 5, `url(#${p}-slot)`, false, p),
        faceMark(MID, "right", 0.44, 0.42, 5, 5, `url(#${p}-slot)`, false, p),
        faceMark(MID, "right", 0.52, 0.42, 5, 5, `url(#${p}-slot)`, false, p),
        faceMark(MID, "right", 0.68, 0.42, 22, 4.5, `url(#${p}-slot)`, false, p),
        el("g", { class: "n3-seam-pulse" }, [faceMark(MID, "left", 0.2, 0.42, 7, 2.6, ORANGE, true, p)]),
        fastener(MID, 0, -MID.half + 28, p),
        fastener(MID, -MID.half + 28, 0, p),
        fastener(MID, MID.half - 28, 0, p),
        fastener(MID, 0, MID.half - 28, p),
        aiEmphasis,
      ],
      [
        slabBody(PLATE_SLABS[3], p),
        slabTop(PLATE_SLABS[3], p),
        ...inlay(PLATE_SLABS[3]),
        plateNumber(PLATE_SLABS[3], 4, false),
      ],
      [
        slabBody(PLATE_SLABS[4], p),
        slabTop(PLATE_SLABS[4], p),
        ...inlay(CAP),
        coreLogo(CX, CAP.top, p),
      ],
    ];

    const plateRefs = plateContents.map((children, index) => {
      const slab = PLATE_SLABS[index];
      const skirt = SKIRT[index];
      const plateChildren = [];
      let shadowEl = null;
      let skirtEl = null;

      if (index > 0) {
        shadowEl = el("path", {
          d: topPath(slab, -6, CX, slab.depth + 34),
          fill: "#6E6556",
          filter: `url(#${p}-blur-spill)`,
          opacity: "0",
        });
        plateChildren.push(shadowEl);
      }
      if (skirt > 0) {
        skirtEl = el("g", { opacity: "0" }, [
          slabBody({ ...slab, top: slab.top + slab.depth - 1, depth: skirt + 1 }, p),
        ]);
        plateChildren.push(skirtEl);
      }
      for (const c of children) plateChildren.push(c);

      const group = el("g", {}, plateChildren);
      return { group, shadowEl, skirtEl, cy: slab.top + slab.depth / 2 };
    });

    svg.replaceChildren(coreDefs(p), ...plateRefs.map((r) => r.group));

    return {
      update(prog) {
        const strongGlow = clamp((prog - 0.4) / 0.5) * 0.6;
        strongGlowPath.setAttribute("opacity", strongGlow.toFixed(3));

        const aiOn = clamp((prog - 0.5) / 0.4);
        const rim = aiOn * 0.9;
        const halo = aiOn * 0.55;
        const spill = halo * 0.35;
        aiSpill.setAttribute("opacity", spill.toFixed(3));
        aiRim.setAttribute("opacity", rim.toFixed(3));
        aiHalo.setAttribute("opacity", halo.toFixed(3));
        aiDot.setAttribute("opacity", rim.toFixed(3));

        plateRefs.forEach((ref, i) => {
          const y = plateY(i, prog);
          const s = plateScale(i, prog);
          const apart = plateProgress(i, prog);
          ref.group.setAttribute(
            "transform",
            `translate(0 ${y.toFixed(2)}) translate(${CX} ${ref.cy}) scale(${s.toFixed(4)}) translate(${-CX} ${-ref.cy})`
          );
          if (ref.shadowEl) ref.shadowEl.setAttribute("opacity", (apart * 0.16).toFixed(3));
          if (ref.skirtEl) ref.skirtEl.setAttribute("opacity", apart.toFixed(3));
        });
      },
    };
  }

  function stageIconSvg(icon) {
    if (icon === "sources") {
      return '<svg class="n3-stage-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1"/><path d="M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9"/><path d="M21 21v-2h-4"/><path d="M3 5h4V3"/><path d="M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3"/></svg>';
    }
    if (icon === "context") {
      return '<svg class="n3-stage-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v9.5"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/></svg>';
    }
    if (icon === "automation") {
      return '<svg class="n3-stage-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="8" height="8" x="3" y="3" rx="2"/><path d="M7 11v4a2 2 0 0 0 2 2h4"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>';
    }
    if (icon === "outcomes") {
      return '<svg class="n3-stage-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7"/></svg>';
    }
    return "";
  }

  function appLogoSvg(app, uid) {
    switch (app) {
      case "Slack":
