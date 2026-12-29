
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
