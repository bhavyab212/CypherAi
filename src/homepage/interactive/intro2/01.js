(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const ARTBOARD = 1000;
  const ISO_X = 0.866;
  const ISO_Y = 0.5;
  const CX = 500;
  const CY = 500;
  const RING_FLATTEN = 0.57;
  const RING_RX = [400, 530];
  const ORANGE = "#FF7A2F";

  const BASE = { half: 168, radius: 40, top: 475, depth: 34 };
  const SEAM_GAP = 9;
  const MID = { half: 151, radius: 36, top: BASE.top - SEAM_GAP - 28, depth: 28 };
  const CAP = { half: 101, radius: 28, top: MID.top - 14, depth: 14 };

  const MOTION = {
    tiltDegrees: 3.5,
    ringParallax: 12,
    backdropParallax: 5,
    orbitSeconds: [70, 95],
    orbitOpenOpacity: 0.15,
  };

  const EXPLODE = {
    spring: { stiffness: 105, damping: 25, mass: 1 },
    gap: 94,
    aiLift: 12,
    topPlateY: 230,
    stagger: 0.05,
    scales: [0.63, 0.62, 0.7, 1.07, 1.06],
  };

  const STAGE_CARDS = {
    left: { edge: -2, width: 31 },
    right: { edge: 0, width: 29 },
    restInset: 10,
    outward: 2,
    beadSeconds: 1.6,
  };

  const STAGES = [
    {
      title: "Connected Sources",
      items: ["Apps", "Documents", "Business Data"],
      apps: ["Slack", "GitHub", "Salesforce"],
      icon: "sources",
      side: "right",
    },
    {
      title: "Business Context",
      items: ["Knowledge", "Memory", "User Context"],
      apps: ["Google Slides", "Notion", "Google Drive"],
      icon: "context",
      side: "left",
    },
    {
      title: "AI Intelligence",
      items: ["Reasoning", "Analysis", "Decisions"],
      apps: ["OpenAI", "Gemini", "Claude"],
      side: "right",
      main: true,
    },
    {
      title: "Workflow Automation",
      items: ["Triggers", "Actions", "Processes"],
      apps: ["Zapier", "Slack", "Airtable"],
      icon: "automation",
      side: "left",
    },
    {
      title: "Business Outcomes",
      items: ["Reports", "Insights", "Results"],
      apps: ["Notion", "Google Sheets", "Google Analytics"],
      icon: "outcomes",
      side: "right",
    },
  ];

  const PLATE_SLABS = [
    { ...BASE, top: BASE.top + 17, depth: 17 },
    { ...BASE, top: BASE.top, depth: 17 },
    MID,
    { ...CAP, top: CAP.top + 7, depth: 7 },
    { ...CAP, top: CAP.top, depth: 7 },
  ];

  const AI_PLATE = 2;
  const SKIRT = [0, 4, 0, 10, 10];
  const TARGET_TOPS = PLATE_SLABS.map(
    (_, i) =>
      EXPLODE.topPlateY +
      (PLATE_SLABS.length - 1 - i) * EXPLODE.gap -
      (i === AI_PLATE ? EXPLODE.aiLift : 0)
  );
  const TRAVEL = PLATE_SLABS.map((slab, i) => TARGET_TOPS[i] - slab.top);

  const clamp = (v) => Math.min(1, Math.max(0, v));
  const round = (n) => Math.round(n * 100) / 100;

  function plateProgress(i, p) {
    const delay = Math.abs(i - AI_PLATE) * EXPLODE.stagger;
    return clamp((p - delay) / (1 - delay));
  }

  function plateY(i, p) {
    return TRAVEL[i] * plateProgress(i, p);
  }

  function plateScale(i, p) {
    return 1 + (EXPLODE.scales[i] - 1) * plateProgress(i, p);
  }

  function tipOffset(i) {
    const { half, radius } = PLATE_SLABS[i];
    return 0.866 * (2 * half - 0.586 * radius) * EXPLODE.scales[i];
  }

  function tipX(i, side) {
    return CX + (side === "right" ? 1 : -1) * tipOffset(i);
  }

  function cornerY(i) {
    return TARGET_TOPS[i] + PLATE_SLABS[i].depth / 2;
  }

  function project(x, y, cx = CX, cy = CY) {
    return [cx + (x - y) * ISO_X, cy + (x + y) * ISO_Y];
  }

  function footprint(half, radius, steps = 14) {
    const r = Math.min(radius, half);
    const c = half - r;
    const corners = [
      [c, c, 0],
      [-c, c, 90],
      [-c, -c, 180],
      [c, -c, 270],
    ];
    const pts = [];
    for (const [ox, oy, start] of corners) {
      for (let i = 0; i <= steps; i++) {
        const a = ((start + (90 * i) / steps) * Math.PI) / 180;
        pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)]);
      }
    }
    return pts;
  }

  function toPath(pts) {
    return "M" + pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L") + "Z";
  }

  function topPath(slab, inset = 0, cx = CX, dy = 0) {
    const half = slab.half - inset;
    const radius = Math.max(slab.radius - inset, 1);
    return toPath(footprint(half, radius).map(([x, y]) => project(x, y, cx, slab.top + dy)));
  }

  function hull(points) {
    const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const build = (list) => {
      const out = [];
      for (const p of list) {
        while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) {
          out.pop();
        }
        out.push(p);
      }
      out.pop();
      return out;
    };
    return [...build(pts), ...build([...pts].reverse())];
  }

  function bodyPath(slab, inset = 0) {
    const half = slab.half - inset;
    const radius = Math.max(slab.radius - inset, 1);
    const outline = footprint(half, radius);
    const upper = outline.map(([x, y]) => project(x, y, CX, slab.top));
    const lower = outline.map(([x, y]) => project(x, y, CX, slab.top + slab.depth));
    return toPath(hull([...upper, ...lower]));
  }

  function facePoint(slab, side, u, v) {
    const { half, top, depth } = slab;
    if (side === "left") {
      const [x, y] = project(-half + 2 * half * u, half, CX, top);
      return [x, y + depth * v];
    }
    const [x, y] = project(half, half - 2 * half * u, CX, top);
    return [x, y + depth * v];
  }

  const FACE_MATRIX = {
    left: `${ISO_X} ${ISO_Y} 0 1`,
    right: `${ISO_X} ${-ISO_Y} 0 1`,
    top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`,
  };

  function ringPoint(rx, angleDeg) {
    const a = (angleDeg * Math.PI) / 180;
    return [round(CX + rx * Math.cos(a)), round(CY + rx * RING_FLATTEN * Math.sin(a))];
  }

  function ringPath(rx) {
    const ry = rx * RING_FLATTEN;
    return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`;
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    }
    for (const c of children) {
      if (c) node.appendChild(c);
    }
    return node;
  }

  const LEAF = "M11 0H19A3 3 0 0 1 22 3V11A11 11 0 0 1 11 22H3A3 3 0 0 1 0 19V11A11 11 0 0 1 11 0Z";
  const TURNS = [0, 90, 180, 270];
  const LOGO_SIDE = ["#B24C19", "#C3531C", "#D15A1F", "#DC6022", "#E46525", "#EA6A28"];
  const LOGO_SCALE = 1.42;

  function syntraLeaves(fill, stroke) {
    return TURNS.map((turn) =>
      el("path", {
        d: LEAF,
        transform: `rotate(${turn}) translate(-25 -25)`,
        fill,
        stroke: stroke || undefined,
        "stroke-width": stroke ? "0.6" : undefined,
      })
    );
  }

  function coreDefs(prefix) {
    const blurSm = `${prefix}-blur-sm`;
    const blurGlow = `${prefix}-blur-glow`;
    const blurSpill = `${prefix}-blur-spill`;
    return el("defs", {}, [
      el("linearGradient", { id: `${prefix}-side`, x1: "0", y1: "0", x2: "1", y2: "0" }, [
        el("stop", { offset: "0", "stop-color": "#F3F1EB" }),
        el("stop", { offset: "0.46", "stop-color": "#E9E6DF" }),
        el("stop", { offset: "0.5", "stop-color": "#DAD6CD" }),
        el("stop", { offset: "1", "stop-color": "#E3DFD7" }),
      ]),
      el("linearGradient", { id: `${prefix}-side-shade`, x1: "0", y1: "0", x2: "0", y2: "1" }, [
        el("stop", { offset: "0.45", "stop-color": "#7C7566", "stop-opacity": "0" }),
        el("stop", { offset: "1", "stop-color": "#7C7566", "stop-opacity": "0.16" }),
      ]),
      el("linearGradient", { id: `${prefix}-bevel`, x1: "0", y1: "0", x2: "1", y2: "1" }, [
        el("stop", { offset: "0", "stop-color": "#FFFFFF" }),
        el("stop", { offset: "1", "stop-color": "#E6E2DA" }),
      ]),
      el("linearGradient", { id: `${prefix}-top`, x1: "0.1", y1: "0", x2: "0.9", y2: "1" }, [
        el("stop", { offset: "0", "stop-color": "#FFFFFF" }),
        el("stop", { offset: "1", "stop-color": "#F2EFE9" }),
      ]),
      el("linearGradient", { id: `${prefix}-inlay`, x1: "0", y1: "0", x2: "1", y2: "1" }, [
        el("stop", { offset: "0", "stop-color": "#EFEBE4" }),
        el("stop", { offset: "1", "stop-color": "#FFFFFF" }),
      ]),
      el("linearGradient", { id: `${prefix}-seam`, x1: "0", y1: "0", x2: "1", y2: "0" }, [
        el("stop", { offset: "0", "stop-color": "#FFC59F" }),
        el("stop", { offset: "0.5", "stop-color": ORANGE }),
        el("stop", { offset: "1", "stop-color": "#FFA470" }),
      ]),
      el("linearGradient", { id: `${prefix}-slot`, x1: "0", y1: "0", x2: "0", y2: "1" }, [
        el("stop", { offset: "0", "stop-color": "#5F5A52" }),
        el("stop", { offset: "1", "stop-color": "#8E897F" }),
      ]),
      el("linearGradient", { id: `${prefix}-logo-top`, x1: "0", y1: "0", x2: "1", y2: "1" }, [
        el("stop", { offset: "0", "stop-color": "#FFB07C" }),
        el("stop", { offset: "0.55", "stop-color": "#FF8442" }),
        el("stop", { offset: "1", "stop-color": "#FF6E24" }),
      ]),
      el("clipPath", { id: `${prefix}-mark-clip` }, syntraLeaves("#000")),
      el("radialGradient", { id: `${prefix}-hole`, cx: "0.5", cy: "0.4", r: "0.7" }, [
        el("stop", { offset: "0", "stop-color": "#D9D5CC" }),
        el("stop", { offset: "1", "stop-color": "#F3F1EB" }),
      ]),
      el("filter", { id: blurSm, x: "-40%", y: "-40%", width: "180%", height: "180%" }, [
        el("feGaussianBlur", { stdDeviation: "3.5" }),
      ]),
      el("filter", { id: blurGlow, x: "-40%", y: "-40%", width: "180%", height: "180%" }, [
        el("feGaussianBlur", { stdDeviation: "9" }),
      ]),
      el("filter", { id: blurSpill, x: "-40%", y: "-40%", width: "180%", height: "180%" }, [
        el("feGaussianBlur", { stdDeviation: "18" }),
      ]),
    ]);
  }

  function slabBody(slab, prefix) {
    const d = bodyPath(slab);
    return el("g", {}, [
      el("path", { d, fill: `url(#${prefix}-side)` }),
      el("path", { d, fill: `url(#${prefix}-side-shade)` }),
      el("path", { d, fill: "none", stroke: "#CFCBC1", "stroke-width": "1", opacity: "0.85" }),
    ]);
  }

  function slabTop(slab, prefix, groove) {
    const children = [
      el("path", { d: topPath(slab), fill: `url(#${prefix}-bevel)`, stroke: "#D9D6D0", "stroke-width": "1" }),
      el("path", { d: topPath(slab, 4.5), fill: `url(#${prefix}-top)`, stroke: "#fff", "stroke-width": "1", opacity: "1" }),
