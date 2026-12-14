(function () {
  "use strict";

  const FILLET_SVG =
    '<path d="M18 0 V18 H0 A18 18 0 0 0 18 0 Z" fill="#E7E8EA"/>';
  const ARROW_UP_RIGHT =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>';
  const PLAY_ICON =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';

  function routeHref(path) {
    const isMobile =
      typeof window !== "undefined" &&
      /^\/m(\/|$)/.test(window.location.pathname);
    return isMobile && path.startsWith("/") && !path.startsWith("/m/")
      ? "/m" + path
      : path;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------------------------------------------------------
     Interactive Card Scenarios & Blueprints
     --------------------------------------------------------- */
  const WORKFLOW_SCENARIOS = {
    invoice: {
      label: "Invoice OCR",
      nodes: [
        { name: "Mail Parser", sub: "PDF attachment intake", ms: "22ms" },
        { name: "Vision OCR", sub: "Line items + tax ID", ms: "210ms" },
        { name: "ERP Match", sub: "3-way PO check passed", ms: "68ms" },
        { name: "QuickBooks", sub: "Draft bill queued", ms: "31ms" },
      ],
      log: '200 OK  { invoice: "#INV-4092", matchedPO: true, delta: "$0.00", elapsed: "331ms" }',
    },
    support: {
      label: "Support Triage",
      nodes: [
        { name: "Webhook", sub: "Inbound ticket + context", ms: "18ms" },
        { name: "AI Triage", sub: "Classify + priority score", ms: "142ms" },
        { name: "HubSpot", sub: "Route ticket + assign owner", ms: "54ms" },
        { name: "Slack Alert", sub: "#support-escalations", ms: "21ms" },
      ],
      log: '200 OK  { ticket: "#TK-814", priority: 94, owner: "assigned", elapsed: "235ms" }',
    },
    pr: {
      label: "PR Triage",
      nodes: [
        { name: "GitHub Hook", sub: "pull_request.opened", ms: "14ms" },
        { name: "Diff Agent", sub: "Risk + security scan", ms: "195ms" },
        { name: "Jira Sync", sub: "Transition CYP-418", ms: "47ms" },
        { name: "Slack Ping", sub: "Reviewer assigned", ms: "19ms" },
      ],
      log: '200 OK  { pr: 418, risk: "low", reviewer: "core-infra", elapsed: "275ms" }',
    },
  };

  const VOICE_SCENARIOS = {
    inbound: {
      label: "Inbound Support",
      caller: "+1 (415) 890-3412 · Maya Lin",
      lang: "EN-US · 540ms",
      turns: [
        {
          role: "AI Agent",
          type: "ai",
          text: "Hi Maya! Thanks for calling CypherAi. Looking to automate customer intake or internal ops?",
        },
        {
          role: "Caller",
          type: "user",
          text: "Mainly 24/7 customer support triage and syncing appointment bookings into HubSpot automatically.",
        },
      ],
      badge: "Booked: Thu 2:00 PM · Synced to CRM",
    },
    renewal: {
      label: "Renewal Reminder",
      caller: "+44 20 7946 0921 · Daniel Osei",
      lang: "EN-UK · 510ms",
      turns: [
        {
          role: "AI Agent",
          type: "ai",
          text: "Hello Daniel, calling from Ops Desk — your annual workspace plan renews next Friday.",
        },
        {
          role: "Caller",
          type: "user",
          text: "Thanks for the heads up, keep the same seat count and send the invoice to finance.",
        },
      ],
      badge: "Renewal: Confirmed · Billing updated",
    },
    triage: {
      label: "After-Hours Triage",
      caller: "+91 98201 44190 · Rohan Kulkarni",
      lang: "EN / HI · 570ms",
      turns: [
        {
          role: "AI Agent",
          type: "ai",
          text: "I see your order #8821 experienced a courier delay. Should I prioritize a replacement shipment?",
        },
        {
          role: "Caller",
          type: "user",
          text: "Yes please, ship to our Mumbai office and text me the tracking ID.",
        },
      ],
      badge: "SLA Saved · Priority ticket #TK-994",
    },
  };

  const RAG_PROMPTS = {
    churn: {
      label: "Q3 Churn Risks",
      latency: "290ms · 98.4% grounded",
      answer:
        "Three enterprise accounts show >35% usage drop in reporting seats over 21 days. Playbook recommends executive check-in + workflow health audit.",
      cites: ["Notion/Playbook.md · 0.96", "Drive/Q3-Health.csv · 0.93", "Slack/#cs-alerts · 0.89"],
    },
    refund: {
      label: "Refund Policy SOP",
      latency: "215ms · 99.1% grounded",
      answer:
        "Self-serve credits under $250 auto-approve within 14 days via Stripe webhook; enterprise prorations require finance sign-off in Jira.",
      cites: ["Notion/Finance-SOP · 0.98", "GitHub/billing-rules · 0.91"],
    },
    sla: {
      label: "Vendor SLA Diff",
      latency: "340ms · 97.8% grounded",
      answer:
        "Primary LLM gateway guarantees 99.95% uptime with 450ms p95; automatic fallback route switches to secondary region in <120ms.",
      cites: ["Drive/MSA-v4.pdf · 0.95", "Docs/Infra-Runbook · 0.92"],
    },
  };

  const CRM_CHANNELS = {
    slack: {
      label: "Slack",
      from: "#enterprise-ops · Acme Corp",
      msg: '"Can we connect Zendesk + HubSpot across 4 regional teams before next Monday?"',
      draft: "Absolutely — our 4-region sync deploys in 5 days with full audit logs. Sent Tue 11 AM calendar invite.",
      score: "94 / 100",
      owner: "Solutions Eng",
      sync: "HubSpot + Slack synced",
      stage: "Discovery Booked",
    },
    whatsapp: {
      label: "WhatsApp",
      from: "WhatsApp Business · Studio Nine",
      msg: '"Hi, looking for a 24/7 booking bot that writes directly to Google Calendar."',
      draft: "Our AI Receptionist connects directly to Google Calendar & CRM with conflict checks. Ready to preview?",
      score: "88 / 100",
      owner: "AI Receptionist",
      sync: "Calendar + Sheet synced",
      stage: "Scheduled",
    },
    hubspot: {
      label: "HubSpot",
      from: "HubSpot Form · FinLedger Ltd",
      msg: '"Need SOC2-ready document extraction for 12k monthly PDFs."',
      draft: "Prepared OCR + ERP pipeline estimate (99.4% field accuracy, <2s turnaround). Attached deck.",
      score: "96 / 100",
      owner: "Enterprise Desk",
      sync: "Ticket #HS-2190 updated",
      stage: "Proposal Ready",
    },
    email: {
      label: "Email",
      from: "ops@northstar.io · Support",
      msg: '"Following up on API onboarding + CRM workspace sync."',
      draft: "Shared tailored rollout checklist with architecture milestones and 2-week delivery timeline.",
      score: "91 / 100",
      owner: "Support Desk",
      sync: "Thread logged to CRM",
      stage: "Follow-Up Sent",
    },
  };

  const TAILORED_MODULES = [
    { id: "guardrails", label: "Guardrail Proxy", on: true },
    { id: "audit", label: "Audit Trail", on: true },
    { id: "failover", label: "Multi-LLM Failover", on: false },
    { id: "vpc", label: "Dedicated VPC", on: false },
  ];

  const CARDS = [
    {
      id: "workflow",
      theme: "cobalt",
      accent: "#1F57C3",
      eyebrow: "SOLUTION 01 · WORKFLOW AUTOMATION",
      topBrand: "CYPHER WORKFLOW ENGINE",
      topMeta: "LIVE PIPELINE · 99.94% OK",
      title: "Automate multi-step workflows with AI.",
      desc: "Trigger webhooks, extract structured data, update CRMs, and ship Slack alerts without manual handoffs.",
      cornerTitle: "Workflow Automation",
      cornerSub: "RState case study",
      href: "/work/rstate-automation/",
      ariaSummary:
        "Workflow Automation: Automate multi-step triggers, data extraction, CRM updates, and approvals.",
    },
    {
      id: "voice",
      theme: "orange",
      accent: "#C2410C",
      eyebrow: "SOLUTION 02 · VOICE AI TELEPHONY",
      topBrand: "CYPHER VOICE STUDIO",
      topMeta: "<580MS LATENCY · 30+ LANGS",
      title: "Sub-second voice agents that answer & book.",
      desc: "Handle inbound support and appointment scheduling in natural human cadence with instant CRM logging.",
      cornerTitle: "AI Calling Agents",
      cornerSub: "Deploy voice pipeline",
      href: "/contact/?from=AI%20Calling%20Agents",
      ariaSummary:
        "AI Calling Agents: Autonomous inbound and outbound voice AI agents with live CRM synchronization.",
    },
    {
      id: "rag",
      theme: "obsidian",
      accent: "#0F766E",
      eyebrow: "SOLUTION 03 · KNOWLEDGE COPILOT",
      topBrand: "CYPHER MEMORY & RAG",
      topMeta: "142K CHUNKS · HYBRID INDEX",
      title: "Instant answers grounded in company memory.",
      desc: "Query Notion, Google Drive, Slack, and GitHub with verified source citations and zero hallucinations.",
      cornerTitle: "Knowledge Copilot",
      cornerSub: "Explore Nitro system",
      href: "/work/nitro/",
      ariaSummary:
        "Knowledge Copilot: Hybrid vector and keyword RAG engine citing Notion, Drive, Slack, and GitHub.",
    },
    {
      id: "crm",
      theme: "ice",
      accent: "#1D4ED8",
      eyebrow: "SOLUTION 04 · CHAT & CRM SYNC",
      topBrand: "OMNICHANNEL CRM SYNC",
      topMeta: "SLACK · WHATSAPP · HUBSPOT · EMAIL",
      title: "Keep every channel synced to your CRM in real time.",
      desc: "Auto-draft replies, classify support requests, assign owners, and keep your CRM clean in real time.",
      cornerTitle: "Chat & CRM Sync",
      cornerSub: "Read Strida case study",
      href: "/work/strida/",
      ariaSummary:
        "Chat and CRM Sync: Bi-directional omnichannel inbox routing, priority scoring, and instant reply drafting.",
    },
    {
      id: "tailored",
      theme: "charcoal",
      accent: "#E04F16",
      eyebrow: "SOLUTION 05 · TAILORED AI SYSTEMS",
      topBrand: "CUSTOM AI ARCHITECTURE",
      topMeta: "DEDICATED VPC · GUARDRAILS",
      title: "Engineered around your stack, SLAs, and security rules.",
      desc: "Configure guardrails, model failover, audit trails, and deployment topology tailored to your enterprise.",
      cornerTitle: "Tailored AI Systems",
      cornerSub: "Book architecture call",
      href: "/contact/?from=Tailored%20AI%20Systems",
      ariaSummary:
        "Tailored AI Systems: Custom enterprise AI architecture with guardrails, audit trails, and VPC deployment.",
    },
  ];

  /* ---------------------------------------------------------
     Interactive Panel Markup per Card
     --------------------------------------------------------- */
  function buildCardBodyHtml(card) {
    if (card.id === "workflow") {
      const sc = WORKFLOW_SCENARIOS.invoice;
      return `
        <div class="rlc-copy">
          <span class="rlc-eyebrow">${esc(card.eyebrow)}</span>
          <h3 class="rlc-title">${esc(card.title)}</h3>
          <p class="rlc-desc">${esc(card.desc)}</p>
          <div class="rlc-chips" data-wf-tabs>
            ${Object.keys(WORKFLOW_SCENARIOS)
              .map(
                (key, i) =>
                  `<button type="button" class="rlc-chip${i === 0 ? " is-active" : ""}" data-wf-tab="${key}">${esc(WORKFLOW_SCENARIOS[key].label)}</button>`
              )
              .join("")}
          </div>
          <div class="rlc-actions">
            <button type="button" class="rlc-btn" data-wf-run>${PLAY_ICON}<span>Run Flow</span></button>
            <span class="rlc-stat-pill" data-wf-stat>1,420 runs/day</span>
          </div>
        </div>
        <div class="rlc-panel" data-wf-panel>
          <div class="rlc-panel__head">
            <span>Execution Graph</span>
            <span class="rlc-badge-live" data-wf-status>READY</span>
          </div>
          <div class="rlc-flow-nodes" data-wf-nodes>
            ${sc.nodes
              .map(
                (n, idx) => `
              <button type="button" class="rlc-node${idx === 0 ? " is-running" : ""}" data-wf-node="${idx}">
                <div class="rlc-node__top">
                  <span class="rlc-node__name">${esc(n.name)}</span>
                  <span class="rlc-node__ms">${esc(n.ms)}</span>
                </div>
                <span class="rlc-node__sub">${esc(n.sub)}</span>
              </button>`
              )
              .join("")}
          </div>
          <div class="rlc-log" data-wf-log>${esc(sc.log)}</div>
        </div>`;
    }

    if (card.id === "voice") {
      const sc = VOICE_SCENARIOS.inbound;
      return `
        <div class="rlc-copy">
          <span class="rlc-eyebrow">${esc(card.eyebrow)}</span>
          <h3 class="rlc-title">${esc(card.title)}</h3>
          <p class="rlc-desc">${esc(card.desc)}</p>
          <div class="rlc-chips" data-voice-tabs>
            ${Object.keys(VOICE_SCENARIOS)
              .map(
                (key, i) =>
                  `<button type="button" class="rlc-chip${i === 0 ? " is-active" : ""}" data-voice-tab="${key}">${esc(VOICE_SCENARIOS[key].label)}</button>`
              )
              .join("")}
          </div>
          <div class="rlc-actions">
            <button type="button" class="rlc-btn" data-voice-play>${PLAY_ICON}<span>Simulate Call</span></button>
            <div class="rlc-wave" data-voice-wave aria-hidden="true">
              <span style="animation-delay:0ms"></span>
              <span style="animation-delay:120ms"></span>
              <span style="animation-delay:240ms"></span>
              <span style="animation-delay:80ms"></span>
              <span style="animation-delay:190ms"></span>
              <span style="animation-delay:310ms"></span>
              <span style="animation-delay:140ms"></span>
            </div>
          </div>
        </div>
        <div class="rlc-panel">
          <div class="rlc-panel__head">
            <span data-voice-caller>${esc(sc.caller)}</span>
            <span class="rlc-badge-live" data-voice-lang>${esc(sc.lang)}</span>
          </div>
          <div class="rlc-transcript" data-voice-transcript>
            ${sc.turns
              .map(
                (t) => `
              <div class="rlc-bubble rlc-bubble--${t.type}">
                <span class="rlc-bubble__role">${esc(t.role)}</span>
                <span>${esc(t.text)}</span>
              </div>`
              )
              .join("")}
          </div>
          <div class="rlc-stat-pill" data-voice-outcome>${esc(sc.badge)}</div>
        </div>`;
    }

    if (card.id === "rag") {
      const p = RAG_PROMPTS.churn;
      return `
        <div class="rlc-copy">
          <span class="rlc-eyebrow">${esc(card.eyebrow)}</span>
          <h3 class="rlc-title">${esc(card.title)}</h3>
          <p class="rlc-desc">${esc(card.desc)}</p>
          <div class="rlc-chips" data-rag-tabs>
            ${Object.keys(RAG_PROMPTS)
              .map(
                (key, i) =>
                  `<button type="button" class="rlc-chip${i === 0 ? " is-active" : ""}" data-rag-tab="${key}">${esc(RAG_PROMPTS[key].label)}</button>`
              )
              .join("")}
          </div>
          <div class="rlc-actions">
            <span class="rlc-stat-pill" data-rag-latency>${esc(p.latency)}</span>
          </div>
        </div>
        <div class="rlc-panel">
          <div class="rlc-panel__head">
            <span>Grounded Synthesis</span>
            <span class="rlc-badge-live">VERIFIED</span>
          </div>
          <p class="rlc-rag-answer" data-rag-answer>${esc(p.answer)}</p>
          <div class="rlc-citations" data-rag-cites>
            ${p.cites.map((c) => `<span class="rlc-cite">${esc(c)}</span>`).join("")}
          </div>
        </div>`;
    }

    if (card.id === "crm") {
      const ch = CRM_CHANNELS.slack;
      return `
        <div class="rlc-copy">
          <span class="rlc-eyebrow">${esc(card.eyebrow)}</span>
          <h3 class="rlc-title">${esc(card.title)}</h3>
          <p class="rlc-desc">${esc(card.desc)}</p>
          <div class="rlc-chips" data-crm-tabs>
            ${Object.keys(CRM_CHANNELS)
              .map(
                (key, i) =>
                  `<button type="button" class="rlc-chip${i === 0 ? " is-active" : ""}" data-crm-tab="${key}">${esc(CRM_CHANNELS[key].label)}</button>`
              )
              .join("")}
          </div>
          <div class="rlc-actions">
            <button type="button" class="rlc-btn" data-crm-sync>${PLAY_ICON}<span>Auto-Draft &amp; Sync</span></button>
          </div>
        </div>
        <div class="rlc-panel">
          <div class="rlc-panel__head">
            <span data-crm-from>${esc(ch.from)}</span>
            <span class="rlc-badge-live" data-crm-stage>${esc(ch.stage)}</span>
          </div>
          <div class="rlc-bubble rlc-bubble--user" data-crm-msg>${esc(ch.msg)}</div>
          <div class="rlc-crm-grid">
            <div class="rlc-crm-kv">
              <div class="rlc-crm-k">Priority Score</div>
              <div class="rlc-crm-v" data-crm-score>${esc(ch.score)}</div>
            </div>
            <div class="rlc-crm-kv">
              <div class="rlc-crm-k">Pipeline Sync</div>
              <div class="rlc-crm-v" data-crm-syncstate>${esc(ch.sync)}</div>
            </div>
          </div>
        </div>`;
    }

    // Card 5: Tailored AI Systems
    return `
      <div class="rlc-copy">
        <span class="rlc-eyebrow">${esc(card.eyebrow)}</span>
        <h3 class="rlc-title">${esc(card.title)}</h3>
        <p class="rlc-desc">${esc(card.desc)}</p>
        <div class="rlc-chips" data-tailored-toggles>
          ${TAILORED_MODULES.map(
            (m) =>
              `<button type="button" class="rlc-chip${m.on ? " is-active" : ""}" data-mod-id="${m.id}" aria-pressed="${m.on ? "true" : "false"}">${esc(m.label)}</button>`
          ).join("")}
        </div>
        <div class="rlc-actions">
          <span class="rlc-stat-pill" data-tailored-summary>2 modules active · Custom spec</span>
        </div>
      </div>
      <div class="rlc-panel">
        <div class="rlc-panel__head">
          <span>Architecture Telemetry</span>
          <span class="rlc-badge-live" data-tailored-tier>ENTERPRISE READY</span>
        </div>
        <div class="rlc-spec-list">
          <div class="rlc-spec-row">
            <span>Uptime &amp; Failover SLA</span>
            <span class="rlc-spec-val" data-spec-sla>99.95%</span>
          </div>
          <div class="rlc-spec-row">
            <span>Security &amp; Compliance</span>
            <span class="rlc-spec-val" data-spec-sec>PII Redact + Audit</span>
          </div>
          <div class="rlc-spec-row">
            <span>Target Delivery</span>
            <span class="rlc-spec-val" data-spec-time>2–3 weeks</span>
          </div>
        </div>
      </div>`;
  }

  function renderDeck(stageEl) {
    stageEl.innerHTML = CARDS.map((card, idx) => {
      const href = routeHref(card.href);
      return `
        <article class="rl-deck__card" data-idx="${idx}" aria-label="${esc(card.ariaSummary)}" style="z-index:${idx + 1};--card-accent:${card.accent}">
          <div class="rl-deck__frame">
            <div class="rl-card-canvas" data-theme="${card.theme}">
              <div class="rlc-topbar">
                <span class="rlc-topbar__brand">
                  <span class="rlc-topbar__dot" aria-hidden="true"></span>
                  <span>${esc(card.topBrand)}</span>
                </span>
                <span class="rlc-topbar__meta rlc-topbar__meta--hide-sm">${esc(card.topMeta)}</span>
              </div>
              <div class="rlc-body">
                ${buildCardBodyHtml(card)}
              </div>
            </div>
            <div class="rl-deck__corner">
              <svg class="rl-deck__fillet rl-deck__fillet--top" viewBox="0 0 18 18" aria-hidden="true">${FILLET_SVG}</svg>
              <svg class="rl-deck__fillet rl-deck__fillet--left" viewBox="0 0 18 18" aria-hidden="true">${FILLET_SVG}</svg>
              <a class="rl-deck__badge" href="${esc(href)}">
                <span class="rl-deck__badge-meta">
                  <span class="rl-deck__badge-title">${esc(card.cornerTitle)}</span>
                  <span class="rl-deck__badge-sub">${esc(card.cornerSub)}</span>
                </span>
                <span class="rl-deck__badge-btn">${ARROW_UP_RIGHT}</span>
              </a>
            </div>
          </div>
        </article>`;
    }).join("");
  }

  /* ---------------------------------------------------------
     Wire In-Card Interactivity
     --------------------------------------------------------- */
  function bindCardInteractions(stageEl) {
    // Card 1: Workflow Automation
    const wfCard = stageEl.querySelector('.rl-deck__card[data-idx="0"]');
    if (wfCard) {
      let currentKey = "invoice";
      let runTimer = null;
      const nodesBox = wfCard.querySelector("[data-wf-nodes]");
      const logEl = wfCard.querySelector("[data-wf-log]");
      const statusEl = wfCard.querySelector("[data-wf-status]");

      function setScenario(key) {
        currentKey = key;
        const sc = WORKFLOW_SCENARIOS[key];
        wfCard.querySelectorAll("[data-wf-tab]").forEach((btn) => {
          btn.classList.toggle("is-active", btn.getAttribute("data-wf-tab") === key);
        });
        if (nodesBox) {
          nodesBox.innerHTML = sc.nodes
            .map(
              (n, i) => `
              <button type="button" class="rlc-node${i === 0 ? " is-running" : ""}" data-wf-node="${i}">
                <div class="rlc-node__top">
                  <span class="rlc-node__name">${esc(n.name)}</span>
                  <span class="rlc-node__ms">${esc(n.ms)}</span>
                </div>
                <span class="rlc-node__sub">${esc(n.sub)}</span>
              </button>`
            )
            .join("");
        }
        if (logEl) logEl.textContent = sc.log;
        if (statusEl) statusEl.textContent = "READY";
      }

      wfCard.querySelectorAll("[data-wf-tab]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (runTimer) clearInterval(runTimer);
          setScenario(btn.getAttribute("data-wf-tab"));
        });
      });

      wfCard.addEventListener("click", (e) => {
        const nodeBtn = e.target.closest("[data-wf-node]");
        if (!nodeBtn) return;
        e.stopPropagation();
        const idx = Number(nodeBtn.getAttribute("data-wf-node"));
        const sc = WORKFLOW_SCENARIOS[currentKey];
        wfCard.querySelectorAll("[data-wf-node]").forEach((n, i) => {
          n.classList.toggle("is-running", i === idx);
        });
        if (statusEl) statusEl.textContent = sc.nodes[idx].name.toUpperCase();
        if (logEl) logEl.textContent = `STEP 0${idx + 1}: ${sc.nodes[idx].name} -> ${sc.nodes[idx].sub} (${sc.nodes[idx].ms})`;
      });

      const runBtn = wfCard.querySelector("[data-wf-run]");
      if (runBtn) {
        runBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (runTimer) clearInterval(runTimer);
          const sc = WORKFLOW_SCENARIOS[currentKey];
          let step = 0;
          if (statusEl) statusEl.textContent = "RUNNING";
          runTimer = setInterval(() => {
            wfCard.querySelectorAll("[data-wf-node]").forEach((n, i) => {
              n.classList.toggle("is-running", i === step);
            });
            if (logEl) {
              logEl.textContent = `EXEC 0${step + 1}/04: ${sc.nodes[step].name} completed in ${sc.nodes[step].ms}`;
            }
            step += 1;
            if (step >= sc.nodes.length) {
              clearInterval(runTimer);
              runTimer = null;
              setTimeout(() => {
                if (statusEl) statusEl.textContent = "COMPLETED";
                if (logEl) logEl.textContent = sc.log;
              }, 260);
            }
          }, 320);
        });
      }
    }

    // Card 2: Voice AI
    const voiceCard = stageEl.querySelector('.rl-deck__card[data-idx="1"]');
    if (voiceCard) {
      let playing = false;
      let playTimer = null;
      const playBtn = voiceCard.querySelector("[data-voice-play]");
      const waveEl = voiceCard.querySelector("[data-voice-wave]");
      const callerEl = voiceCard.querySelector("[data-voice-caller]");
      const langEl = voiceCard.querySelector("[data-voice-lang]");
      const transcriptEl = voiceCard.querySelector("[data-voice-transcript]");
      const outcomeEl = voiceCard.querySelector("[data-voice-outcome]");

      function applyVoice(key) {
        const sc = VOICE_SCENARIOS[key];
        voiceCard.querySelectorAll("[data-voice-tab]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-voice-tab") === key);
        });
        if (callerEl) callerEl.textContent = sc.caller;
        if (langEl) langEl.textContent = sc.lang;
        if (transcriptEl) {
          transcriptEl.innerHTML = sc.turns
            .map(
              (t) => `
            <div class="rlc-bubble rlc-bubble--${t.type}">
              <span class="rlc-bubble__role">${esc(t.role)}</span>
              <span>${esc(t.text)}</span>
            </div>`
            )
            .join("");
        }
        if (outcomeEl) outcomeEl.textContent = sc.badge;
      }

      function stopWave() {
        playing = false;
        if (playTimer) clearTimeout(playTimer);
        if (waveEl) waveEl.classList.remove("is-playing");
        if (playBtn) playBtn.innerHTML = PLAY_ICON + "<span>Simulate Call</span>";
      }

      voiceCard.querySelectorAll("[data-voice-tab]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          stopWave();
          applyVoice(btn.getAttribute("data-voice-tab"));
        });
      });

      if (playBtn) {
        playBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (playing) {
            stopWave();
            return;
          }
          playing = true;
          if (waveEl) waveEl.classList.add("is-playing");
          playBtn.innerHTML = "<span>Pause Stream</span>";
          playTimer = setTimeout(stopWave, 3600);
        });
      }
    }

    // Card 3: RAG Knowledge Copilot
    const ragCard = stageEl.querySelector('.rl-deck__card[data-idx="2"]');
    if (ragCard) {
      const answerEl = ragCard.querySelector("[data-rag-answer]");
      const citesEl = ragCard.querySelector("[data-rag-cites]");
      const latEl = ragCard.querySelector("[data-rag-latency]");

      ragCard.querySelectorAll("[data-rag-tab]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const key = btn.getAttribute("data-rag-tab");
          const p = RAG_PROMPTS[key];
          if (!p) return;
          ragCard.querySelectorAll("[data-rag-tab]").forEach((b) => {
            b.classList.toggle("is-active", b === btn);
          });
          if (answerEl) answerEl.textContent = p.answer;
          if (latEl) latEl.textContent = p.latency;
          if (citesEl) {
            citesEl.innerHTML = p.cites
              .map((c) => `<span class="rlc-cite">${esc(c)}</span>`)
              .join("");
          }
        });
      });
    }

    // Card 4: Chat & CRM Sync
    const crmCard = stageEl.querySelector('.rl-deck__card[data-idx="3"]');
    if (crmCard) {
      let activeChannel = "slack";
      let drafted = false;
      const fromEl = crmCard.querySelector("[data-crm-from]");
      const stageBadge = crmCard.querySelector("[data-crm-stage]");
      const msgEl = crmCard.querySelector("[data-crm-msg]");
      const scoreEl = crmCard.querySelector("[data-crm-score]");
      const syncEl = crmCard.querySelector("[data-crm-syncstate]");
      const syncBtn = crmCard.querySelector("[data-crm-sync]");

      function renderChannel(key, showDraft) {
        activeChannel = key;
        drafted = showDraft;
        const ch = CRM_CHANNELS[key];
        crmCard.querySelectorAll("[data-crm-tab]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-crm-tab") === key);
        });
        if (fromEl) fromEl.textContent = ch.from;
        if (stageBadge) stageBadge.textContent = showDraft ? "AI DRAFT SYNCED" : ch.stage;
        if (msgEl) {
          msgEl.className = "rlc-bubble " + (showDraft ? "rlc-bubble--ai" : "rlc-bubble--user");
          msgEl.textContent = showDraft ? "AI Reply -> " + ch.draft : ch.msg;
        }
        if (scoreEl) scoreEl.textContent = ch.score;
        if (syncEl) syncEl.textContent = showDraft ? "Dispatched · " + ch.owner : ch.sync;
      }

      crmCard.querySelectorAll("[data-crm-tab]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          renderChannel(btn.getAttribute("data-crm-tab"), false);
        });
      });

      if (syncBtn) {
        syncBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          renderChannel(activeChannel, !drafted);
        });
      }
    }

    // Card 5: Tailored AI Configurator
    const tailoredCard = stageEl.querySelector('.rl-deck__card[data-idx="4"]');
    if (tailoredCard) {
      const state = { guardrails: true, audit: true, failover: false, vpc: false };
      const sumEl = tailoredCard.querySelector("[data-tailored-summary]");
      const slaEl = tailoredCard.querySelector("[data-spec-sla]");
      const secEl = tailoredCard.querySelector("[data-spec-sec]");
      const timeEl = tailoredCard.querySelector("[data-spec-time]");

      function updateTailored() {
        const activeCount = Object.values(state).filter(Boolean).length;
        if (sumEl) sumEl.textContent = `${activeCount} module${activeCount === 1 ? "" : "s"} active · Custom spec`;
        if (slaEl) slaEl.textContent = state.failover ? "99.99% Dual-Region" : "99.95% Standard";
        if (secEl) {
          if (state.vpc && state.guardrails) secEl.textContent = "Dedicated VPC + SOC2";
          else if (state.vpc) secEl.textContent = "Private VPC Isolation";
          else if (state.guardrails || state.audit) secEl.textContent = "PII Redact + Audit";
          else secEl.textContent = "Standard TLS";
        }
        if (timeEl) timeEl.textContent = state.vpc ? "3–4 weeks" : activeCount >= 3 ? "2–3 weeks" : "1–2 weeks";
      }

      tailoredCard.querySelectorAll("[data-mod-id]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const id = btn.getAttribute("data-mod-id");
          state[id] = !state[id];
          btn.classList.toggle("is-active", state[id]);
          btn.setAttribute("aria-pressed", state[id] ? "true" : "false");
          updateTailored();
        });
      });
    }
  }

  /* ---------------------------------------------------------
     60fps Spring-Smoothed Scroll Stacking Physics
     --------------------------------------------------------- */
  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function init() {
    const section = document.getElementById("rl-solutions");
    const pinEl = document.getElementById("rl-deck-pin");
    const stageEl = document.getElementById("rl-deck-stage");
    if (!section || !pinEl || !stageEl) return;
    if (stageEl.__rlDeckInit) return;
    stageEl.__rlDeckInit = true;

    renderDeck(stageEl);
    bindCardInteractions(stageEl);

    const cards = Array.from(stageEl.querySelectorAll(".rl-deck__card"));
    const N = cards.length;
    const reduced =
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
