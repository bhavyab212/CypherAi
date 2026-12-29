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
