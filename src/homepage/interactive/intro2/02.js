    ];
    if (groove !== undefined) {
      children.push(
        el("path", { d: topPath(slab, groove), fill: "none", stroke: "#DAD6CE", "stroke-width": "1.2" })
      );
    }
    return el("g", {}, children);
  }

  function faceMark(slab, side, u, v, w, h, fill, glow, prefix) {
    const [x, y] = facePoint(slab, side, u, v);
    const children = [];
    if (glow) {
      children.push(
        el("rect", {
          x: -w / 2 - 2,
          y: -h / 2 - 3,
          width: w + 4,
          height: h + 6,
          rx: h,
          fill,
          filter: `url(#${prefix}-blur-sm)`,
          opacity: "0.75",
        })
      );
    }
    children.push(el("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: h / 2, fill }));
    return el("g", { transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)` }, children);
  }

  function panelLine(slab, side, v, from = 0.14, to = 0.86) {
    const [x1, y1] = facePoint(slab, side, from, v);
    const [x2, y2] = facePoint(slab, side, to, v);
    return el("line", { x1, y1, x2, y2, stroke: "#A7A298", "stroke-width": "0.9", opacity: "0.55" });
  }

  function fastener(slab, x, y, prefix) {
    const [px, py] = project(x, y, CX, slab.top);
    return el("g", { transform: `translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)` }, [
      el("circle", { r: "6.5", fill: `url(#${prefix}-hole)`, stroke: "#C9C5BB", "stroke-width": "1" }),
    ]);
  }

  function coreLogo(x, y, prefix) {
    const plane = (lift) => `translate(${x} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(${LOGO_SCALE})`;
    const children = [
      el("g", { transform: `${plane(0)} translate(2.4 2.4)`, opacity: "0.22", filter: `url(#${prefix}-blur-sm)` }, syntraLeaves("#6E6556")),
    ];
    for (const fill of LOGO_SIDE) {
      children.push(el("g", { transform: plane(LOGO_SIDE.indexOf(fill)) }, syntraLeaves(fill)));
    }
    children.push(
      el("g", { transform: plane(LOGO_SIDE.length) }, [
        el("rect", {
          x: "-27",
          y: "-27",
          width: "54",
          height: "54",
          fill: `url(#${prefix}-logo-top)`,
          "clip-path": `url(#${prefix}-mark-clip)`,
        }),
        ...syntraLeaves("none", "#FFD3B4"),
      ])
    );
    return el("g", {}, children);
  }

  function plateNumber(slab, n, main) {
    const k = slab.half * 0.56;
    const [x, y] = project(k, k, CX, slab.top);
    const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`;
    const label = String(n).padStart(2, "0");
    const attrs = {
      "text-anchor": "middle",
      "dominant-baseline": "central",
      "font-size": "25",
      "font-weight": "500",
      "letter-spacing": "2.5",
    };
    const t1 = el("text", { ...attrs, transform: `translate(0 0.9) ${plane}`, fill: "#FFFFFF", opacity: "0.95" });
    t1.textContent = label;
    const t2 = el("text", { ...attrs, transform: plane, fill: main ? "#FF8C4D" : "#CBC6BC" });
    t2.textContent = label;
    return el("g", { transform: `translate(${x.toFixed(2)} ${y.toFixed(2)})`, "aria-hidden": "true" }, [t1, t2]);
  }

  function buildDepthBackdrop(svg) {
    svg.replaceChildren(
      el("defs", {}, [
        el("linearGradient", { id: "n3-glass", x1: "0", y1: "0", x2: "1", y2: "1" }, [
          el("stop", { offset: "0", "stop-color": "#fff", "stop-opacity": "0.7" }),
          el("stop", { offset: "1", "stop-color": "#fff", "stop-opacity": "0.12" }),
        ]),
      ]),
      el("g", { fill: "url(#n3-glass)", stroke: "#E3E0D9", "stroke-width": "1", opacity: "0.35" }, [
        el("rect", { width: "290", height: "250", rx: "22", transform: "matrix(0.866 -0.5 0 1 232 300)" }),
        el("rect", { width: "290", height: "250", rx: "22", transform: "matrix(0.866 0.5 0 1 520 150)" }),
      ]),
      el(
        "g",
        { fill: "#fff", stroke: "#CFCBC1", "stroke-width": "1" },
        [
          [118, 132],
          [318, 82],
          [690, 96],
          [884, 188],
          [936, 470],
          [70, 512],
          [150, 858],
          [850, 846],
        ].map(([x, y], i) => el("circle", { cx: x, cy: y, r: i % 3 === 0 ? 4 : 3, opacity: "0.85" }))
      )
    );
  }

  function buildTechnicalBackdrop(svg) {
    const dots = Array.from({ length: 26 }, (_, i) => {
      const a = (i * 137.5 * Math.PI) / 180;
      const r = 160 + ((i * 53) % 340);
      return [
        round(CX + r * Math.cos(a) * 1.02),
        round(CY + r * Math.sin(a) * RING_FLATTEN * 1.6),
        0.8 + (i % 3) * 0.5,
      ];
    });
    svg.replaceChildren(
      el("defs", {}, [
        el("linearGradient", { id: "n3-axis-v", x1: "0", y1: "0", x2: "0", y2: "1" }, [
          el("stop", { offset: "0", "stop-color": "#C9C5BC", "stop-opacity": "0" }),
          el("stop", { offset: "0.5", "stop-color": "#C9C5BC", "stop-opacity": "0.45" }),
          el("stop", { offset: "1", "stop-color": "#C9C5BC", "stop-opacity": "0" }),
        ]),
        el("linearGradient", { id: "n3-axis-h", x1: "0", y1: "0", x2: "1", y2: "0" }, [
          el("stop", { offset: "0", "stop-color": "#C9C5BC", "stop-opacity": "0" }),
          el("stop", { offset: "0.5", "stop-color": "#C9C5BC", "stop-opacity": "0.7" }),
          el("stop", { offset: "1", "stop-color": "#C9C5BC", "stop-opacity": "0" }),
        ]),
      ]),
      el("rect", { x: CX - 0.5, y: "110", width: "1", height: "780", fill: "url(#n3-axis-v)" }),
      el("rect", { x: "70", y: CY - 0.5, width: "860", height: "1", fill: "url(#n3-axis-h)" }),
      el(
        "g",
        { fill: "#C9C5BC" },
        dots.map(([x, y, r], i) => el("circle", { cx: x, cy: y, r, opacity: (0.35 + (i % 4) * 0.12).toFixed(2) }))
      ),
      el(
        "g",
        { stroke: "#C9C5BC", "stroke-width": "1", opacity: "0.5" },
        [
          [212, 292],
          [790, 690],
          [860, 430],
          [150, 560],
        ].map(([x, y]) => el("path", { d: `M${x - 5} ${y}h10M${x} ${y - 5}v10` }))
      )
    );
  }

  function buildOrbitalSystem(svg) {
    svg.replaceChildren(
      el("g", { fill: "none", stroke: "#D9D6D0", "stroke-width": "1" }, [
        el("ellipse", { cx: CX, cy: CY, rx: RING_RX[0], ry: RING_RX[0] * RING_FLATTEN, opacity: "0.8" }),
        el("ellipse", { cx: CX, cy: CY, rx: RING_RX[1], ry: RING_RX[1] * RING_FLATTEN, opacity: "0.65" }),
      ])
    );
  }

  function buildParticles(svg, half, animateBeads) {
    const nodes = [
      { ring: 0, angle: 20, size: 7 },
      { ring: 0, angle: 110, size: 5.5 },
      { ring: 0, angle: 200, size: 8 },
      { ring: 0, angle: 290, size: 6 },
      { ring: 1, angle: 60, size: 6 },
      { ring: 1, angle: 132, size: 8 },
      { ring: 1, angle: 204, size: 5.5 },
      { ring: 1, angle: 276, size: 7 },
      { ring: 1, angle: 348, size: 6.5 },
    ];
    const prefix = `n3-p-${half}`;
    const clipId = `n3-clip-${half}`;
    svg.replaceChildren(
      el("defs", {}, [
        el("clipPath", { id: clipId }, [
          half === "back"
            ? el("rect", { x: "-200", y: "-200", width: "1400", height: CY + 200 })
            : el("rect", { x: "-200", y: CY, width: "1400", height: "700" }),
        ]),
        el("linearGradient", { id: `${prefix}-body`, x1: "0.15", y1: "0.1", x2: "0.85", y2: "0.95" }, [
          el("stop", { offset: "0", "stop-color": "#FFE7D8", "stop-opacity": "0.9" }),
          el("stop", { offset: "0.5", "stop-color": "#FFA56E", "stop-opacity": "0.88" }),
          el("stop", { offset: "1", "stop-color": "#F2661F", "stop-opacity": "0.95" }),
        ]),
        el("radialGradient", { id: `${prefix}-refract`, cx: "0.6", cy: "0.78", r: "0.45" }, [
          el("stop", { offset: "0", "stop-color": "#FFF4EC", "stop-opacity": "0.85" }),
          el("stop", { offset: "1", "stop-color": "#FFF4EC", "stop-opacity": "0" }),
        ]),
        el("linearGradient", { id: `${prefix}-rim`, x1: "0", y1: "0", x2: "0", y2: "1" }, [
          el("stop", { offset: "0", "stop-color": "#FFFFFF", "stop-opacity": "0.95" }),
          el("stop", { offset: "1", "stop-color": "#C94F12", "stop-opacity": "0.55" }),
        ]),
        el("radialGradient", { id: `${prefix}-halo`, cx: "0.5", cy: "0.5", r: "0.5" }, [
          el("stop", { offset: "0.5", "stop-color": "#FF7A2F", "stop-opacity": "0.12" }),
          el("stop", { offset: "1", "stop-color": "#FF7A2F", "stop-opacity": "0" }),
        ]),
        el("filter", { id: `${prefix}-shadow`, x: "-80%", y: "-80%", width: "260%", height: "260%" }, [
          el("feDropShadow", { dx: "0", dy: "2.5", stdDeviation: "2.5", "flood-color": "#9A4A1E", "flood-opacity": "0.25" }),
        ]),
      ]),
      el(
        "g",
        { "clip-path": `url(#${clipId})` },
        nodes.map((node) => {
          const rx = RING_RX[node.ring];
          const [x, y] = ringPoint(rx, node.angle);
          const dur = MOTION.orbitSeconds[node.ring];
          const reverse = node.ring === 1;
          const start = node.angle / 360;
          const begin = -dur * (reverse ? 1 - start : start);
          const s = node.size;
          const crystal = el("g", { filter: `url(#${prefix}-shadow)` }, [
            el("circle", { r: s * 1.55, fill: `url(#${prefix}-halo)` }),
            el("circle", { r: s, fill: `url(#${prefix}-body)` }),
            el("circle", { r: s, fill: `url(#${prefix}-refract)` }),
            el("circle", { r: s - 0.5, fill: "none", stroke: `url(#${prefix}-rim)`, "stroke-width": "1" }),
            el("ellipse", {
              cx: -s * 0.32,
              cy: -s * 0.4,
              rx: s * 0.36,
              ry: s * 0.2,
              transform: `rotate(-30 ${-s * 0.32} ${-s * 0.4})`,
              fill: "#FFFFFF",
              opacity: "0.95",
            }),
            el("circle", { cx: s * 0.34, cy: -s * 0.5, r: Math.max(0.7, s * 0.07), fill: "#FFFFFF", opacity: "0.85" }),
          ]);
          const group = el(
            "g",
            { transform: animateBeads ? undefined : `translate(${x.toFixed(1)} ${y.toFixed(1)})` },
            [crystal]
          );
          if (animateBeads) {
            group.appendChild(
              el("animateMotion", {
                dur: `${dur}s`,
                begin: `${begin}s`,
                repeatCount: "indefinite",
                path: ringPath(rx),
                ...(reverse ? { keyPoints: "1;0", keyTimes: "0;1", calcMode: "linear" } : {}),
              })
            );
          }
          return group;
        })
      )
    );
  }

  function buildCoreShadow(svg) {
