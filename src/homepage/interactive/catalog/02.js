        '<div class="rl-pills">' + pills + '</div>' +
        (entries.length ? ('<div class="rl-auto-wrap">' + featured + '<div class="rl-auto-grid">' + grid + '</div></div>') :
          '<div class="rl-empty">No workflows found for the selected category.</div>') +
      '</div>';

    content.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => renderAutomationsList(btn.getAttribute('data-cat')));
    });
    content.querySelectorAll('[data-automation]').forEach((btn) => {
      btn.addEventListener('click', () => renderAutomationDetail(btn.getAttribute('data-automation')));
    });
  }

  function renderAutomationDetail(id) {
    const e = window.RL_AUTOMATIONS.find((x) => x.id === id);
    if (!e) return renderAutomationsList();
    const content = document.getElementById('rl-modal-content');

    content.innerHTML =
      '<div class="rl-detail">' +
        '<button class="rl-back" data-back="automations">' + I.arrowLeft + ' BACK TO AUTOMATIONS</button>' +
        '<div class="rl-detail__head">' +
          window.RL_automationMark(e.logoType, 'lg') +
          '<div><div class="rl-featured__category">' + e.category + '</div><h1>' + e.title + '</h1></div>' +
        '</div>' +
        '<div class="rl-auto-detail-grid">' +
          '<div class="rl-detail__main">' +
            '<div class="rl-detail__section"><h3>' + I.workflow + ' How this workflow is structured</h3><p>' + e.explainer + '</p></div>' +
            '<div class="rl-detail__section"><h3>' + I.circleCheck + ' Capabilities</h3><div class="rl-chips">' + e.tags.map((t) => '<span class="rl-chip">' + t + '</span>').join('') + '</div></div>' +
            '<div class="rl-detail__section"><h3>Status</h3><span class="rl-status-pill">' + e.status + '</span></div>' +
          '</div>' +
          '<div class="rl-detail__side">' +
            '<div class="rl-auto-canvas"><img src="' + e.workflowImage + '" alt="Workflow for ' + e.title + '"></div>' +
            '<button class="rl-cta-btn" data-contact="1">Discuss a similar system ' + I.arrowRight + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    content.querySelector('[data-back]').addEventListener('click', () => renderAutomationsList());
    content.querySelector('[data-contact]').addEventListener('click', goToContact);
    content.scrollTop = 0;
  }

  // ---------- Wiring ----------
  function init() {
    initSpotlights();
    const workCard = document.getElementById('rl-quicklaunch-work');
    const servicesCard = document.getElementById('rl-quicklaunch-services');
    if (workCard) workCard.addEventListener('click', () => openModal('automations'));
    if (servicesCard) servicesCard.addEventListener('click', () => openModal('services'));

    const overlay = document.getElementById('rl-modal-overlay');
    const closeBtn = document.getElementById('rl-modal-close');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (overlay) {
      overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
    }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modalOpen) closeModal(); });
  }

  window.__rlInitCatalog = init;
})();
