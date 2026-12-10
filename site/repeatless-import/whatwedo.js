(function () {
  const CARDS = [
    { icon: "barChart3", title: "Proven Results", body: "Measured gains from practical automation builds", label: "Proven\nResults", detail: "Real impact for real businesses. Clients across the USA, Canada, and India have reduced manual work, accelerated lead response, and cut operational costs with custom automation." },
    { icon: "gitBranch", title: "n8n Automation", body: "Connected workflows that remove repetitive work", label: "n8n\nAutomation", detail: "Custom automation, maximum efficiency. I design powerful workflows from CRMs to SaaS tools, integrating n8n with Sheets, GHL, Slack, WhatsApp, and more." },
    { icon: "bot", title: "Consultant Approach", body: "Founder-led strategy, build, and iteration", label: "Consultant\nApproach", detail: "Unlike agencies, I work as your dedicated automation consultant, hands-on from strategy to deployment, with ongoing support and optimization as your business scales." },
    { icon: "sparkles", title: "AI Integration", body: "Embedding intelligence directly into your daily operations", label: "AI\nIntegration", detail: "Bringing generative AI directly into your business workflows. From intelligent lead sorting to auto-drafting responses, AI saves countless hours of manual review." },
    { icon: "zap", title: "Workflow Optimization", body: "Streamlining complex processes for maximum speed", label: "Workflow\nOptimization", detail: "We analyze your bottlenecks and re-architect your data flow. By removing redundant steps, we ensure your team spends time on high-value tasks instead of data entry." },
    { icon: "trendingUp", title: "Continuous Scaling", body: "Adapting automations as your business volume grows", label: "Continuous\nScaling", detail: "Automations that grow with you. Our infrastructure is designed to handle 10x the volume without breaking a sweat, ensuring smooth operations during rapid scaling." },
    { icon: "link2", title: "Seamless APIs", body: "Bridging software silos to unify your tech stack", label: "Seamless\nAPIs", detail: "No more disjointed tools. We build custom API connectors to ensure your CRM, marketing platforms, and internal databases communicate flawlessly in real-time." },
  ];



  const VISUALS = [
    ["/repeatless-import/assets/workflow_automation_diagram.png", "Example of a multi-step automation workflow"],
    ["/repeatless-import/assets/automations/calling_agent.png", "Workflow that connects a calling agent with a calendar"],
    ["/repeatless-import/assets/automations/sales_agent.png", "Example of an AI-assisted sales workflow"],
    ["/repeatless-import/assets/automations/website_audit_agent.png", "Website audit workflow using AI models"],
    ["/repeatless-import/assets/automations/coustmer_follow_up_system.png", "Example of a customer follow-up workflow"],
    ["/repeatless-import/assets/automations/social_media_content_factory_agent.png", "Example of an automated content workflow"],
    ["/repeatless-import/assets/automations/whatsapp_ai_agent_resturant.png", "Example of a connected WhatsApp workflow"]
  ];

  let currentSection = null;
  let cleanup = null;

  window.__rlInitWhatWeDo = function () {
    const section = document.getElementById("wwd-section");
    if (!section || section === currentSection) return;
    if (cleanup) cleanup();
    currentSection = section;
    const navigation = section.querySelector(".wwd-tabs");
    const panel = section.querySelector(".wwd-display");
    const title = section.querySelector(".wwd-copy__title");
    const body = section.querySelector(".wwd-copy__body");
    const detail = section.querySelector(".wwd-copy__detail");
    const image = section.querySelector(".wwd-visual img");
    const imageButton = section.querySelector(".wwd-visual__frame");
    const dialog = section.querySelector(".wwd-dialog");
    const dialogImage = dialog.querySelector("img");
    const previous = section.querySelector(".wwd-prev");
    const next = section.querySelector(".wwd-next");
    const autoButton = section.querySelector(".wwd-auto");
    const counts = section.querySelectorAll(".wwd-count, .wwd-display__count");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const abort = new AbortController();
    const vertical = window.matchMedia("(min-width: 810px)");
    function updateOrientation() {
      navigation.setAttribute("aria-orientation", vertical.matches ? "vertical" : "horizontal");
    }
    updateOrientation();
    vertical.addEventListener("change", updateOrientation, { signal: abort.signal });
    let active = 0;
    let rendered = false;
    let trigger = null;
    let context = null;
    let visible = false;
    let hovering = false;
    let autoPaused = reduced.matches;
    let lastAdvance = performance.now();
    const advanceDelay = 6500;

    const tabs = CARDS.map((card, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wwd-tab";
      button.id = "wwd-tab-" + index;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", "wwd-feature");
      const heading = document.createElement("span");
      heading.className = "wwd-tab__heading";
      const number = document.createElement("span");
      number.className = "wwd-tab__number";
      number.textContent = String(index + 1).padStart(2, "0");
      number.setAttribute("aria-hidden", "true");
      heading.textContent = card.title;
      const summary = document.createElement("span");
      summary.className = "wwd-tab__summary";
      summary.textContent = card.body;
      const progress = document.createElement("span");
      progress.className = "wwd-tab__progress";
      progress.setAttribute("aria-hidden", "true");
      button.append(number, heading, summary, progress);
      navigation.appendChild(button);
      button.addEventListener("click", () => select(index, true), { signal: abort.signal });
      button.addEventListener("keydown", (event) => {
        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        let destination = index;
        if (event.key === "Home") destination = 0;
        else if (event.key === "End") destination = CARDS.length - 1;
        else destination = (index + (event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1) + CARDS.length) % CARDS.length;
        tabs[destination].focus();
        select(destination, true);
      }, { signal: abort.signal });
      return button;
    });

    function select(index, fromControl) {
      const destination = Math.max(0, Math.min(CARDS.length - 1, index));
      const direction = destination > active ? 1 : -1;
      const changed = destination !== active;
      if (!changed && rendered && !fromControl) return;
      rendered = true;
      active = destination;
      lastAdvance = performance.now();
      section.style.setProperty("--wwd-progress", "0");
      const card = CARDS[active];
      counts.forEach((count, i) => { count.textContent = String(active + 1).padStart(2, "0") + (i ? " — 07" : " / 07"); });
      tabs.forEach((tab, i) => {
        tab.setAttribute("aria-selected", String(i === active));
        tab.tabIndex = i === active ? 0 : -1;
      });
      if (changed && navigation.scrollWidth > navigation.clientWidth) {
        const tabRect = tabs[active].getBoundingClientRect();
        const navRect = navigation.getBoundingClientRect();
        if (tabRect.left < navRect.left || tabRect.right > navRect.right) {
          navigation.scrollBy({
            left: tabRect.left - navRect.left - (navRect.width - tabRect.width) / 2,
            behavior: reduced.matches ? "auto" : "smooth",
          });
        }
      }
      panel.setAttribute("aria-labelledby", tabs[active].id);
      panel.setAttribute("aria-live", fromControl ? "polite" : "off");
      title.textContent = card.title;
      body.textContent = card.body;
      detail.textContent = card.detail;
      if (image.getAttribute("src") !== VISUALS[active][0]) image.src = VISUALS[active][0];
      image.alt = VISUALS[active][1];
      previous.disabled = active === 0;
      next.disabled = active === CARDS.length - 1;
      if (changed && !reduced.matches && window.gsap) {
        window.gsap.fromTo([title, body, detail],
          { opacity: 0, y: 16 * direction },
          { opacity: 1, y: 0, duration: .5, stagger: .04, ease: "power3.out", overwrite: true });
        window.gsap.fromTo(image,
          { opacity: .4, x: 24 * direction, scale: 1.04 },
          { opacity: 1, x: 0, scale: 1, duration: .7, ease: "power3.out", overwrite: true });
      }
      if (fromControl && trigger && trigger.isActive) {
        const progress = (active + .5) / CARDS.length;
        window.scrollTo({ top: trigger.start + (trigger.end - trigger.start) * progress, behavior: "auto" });
        trigger.update();
      }
    }

    imageButton.addEventListener("click", () => {
      dialogImage.src = image.src;
      dialogImage.alt = image.alt;
      dialog.showModal();
    }, { signal: abort.signal });
    dialog.querySelector(".wwd-dialog__close").addEventListener("click", () => dialog.close(), { signal: abort.signal });
    function updateAutoplayControl() {
      autoButton.setAttribute("aria-pressed", String(!autoPaused));
      autoButton.textContent = autoPaused ? "Play autoplay" : "Pause autoplay";
    }
    updateAutoplayControl();
    autoButton.addEventListener("click", () => {
      autoPaused = !autoPaused;
      lastAdvance = performance.now();
      section.style.setProperty("--wwd-progress", "0");
      updateAutoplayControl();
    }, { signal: abort.signal });
    previous.addEventListener("click", () => select(active - 1, true), { signal: abort.signal });
    next.addEventListener("click", () => select(active + 1, true), { signal: abort.signal });
    select(0, false);

    if (!reduced.matches && window.gsap && window.ScrollTrigger) {
      const gsap = window.gsap;
      gsap.registerPlugin(window.ScrollTrigger);
      context = gsap.context(() => {
        gsap.fromTo(section.querySelector(".wwd-head"),
          { opacity: .4, y: 45 },
          { opacity: 1, y: 0, ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "top 20%", scrub: .5 } });
        gsap.fromTo(image,
          { scale: 1.18, opacity: .55 },
          { scale: 1, opacity: 1, ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "top top", scrub: .5 } });
        gsap.fromTo(section.querySelector(".wwd-rail"),
          { opacity: .3, x: -38 },
          { opacity: 1, x: 0, ease: "none", scrollTrigger: { trigger: section, start: "top 90%", end: "top 15%", scrub: .7 } });
        gsap.fromTo(panel,
          { opacity: .35, y: 50, rotateX: 6, scale: .96 },
          { opacity: 1, y: 0, rotateX: 0, scale: 1, ease: "none", scrollTrigger: { trigger: section, start: "top 90%", end: "top 15%", scrub: .7 } });
        gsap.fromTo(section.querySelector(".wwd-atmosphere"),
          { yPercent: 12, scale: .9 },
          { yPercent: -12, scale: 1.1, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 } });
        if (window.matchMedia("(min-width: 810px) and (min-height: 650px), (max-width: 809px) and (min-height: 780px)").matches) {
          trigger = window.ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "+=320%",
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            onUpdate(self) {
              select(Math.min(CARDS.length - 1, Math.floor(self.progress * CARDS.length)), false);
            }
          });
        } else {
          gsap.fromTo(section.querySelector(".wwd-stage"),
            { y: 45, opacity: .4 },
            { y: 0, opacity: 1, ease: "none",
              scrollTrigger: { trigger: section, start: "top 85%", end: "center 70%", scrub: .5 } });
        }
      }, section);
    }
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      lastAdvance = performance.now();
    }, { threshold: .45 });
    visibility.observe(section);
    [navigation, imageButton].forEach((element) => {
      element.addEventListener("pointerenter", () => { hovering = true; }, { signal: abort.signal });
      element.addEventListener("pointerleave", () => { hovering = false; lastAdvance = performance.now(); }, { signal: abort.signal });
    });
    section.addEventListener("focusout", () => { lastAdvance = performance.now(); }, { signal: abort.signal });
    const autoplay = setInterval(() => {
      if (!section.isConnected || !visible || document.hidden || autoPaused || hovering || navigation.contains(document.activeElement) || document.activeElement === imageButton || dialog.open) return;
      const elapsed = performance.now() - lastAdvance;
      section.style.setProperty("--wwd-progress", String(Math.min(elapsed / advanceDelay, 1)));
      if (elapsed >= advanceDelay) select((active + 1) % CARDS.length, false);
    }, 100);

    cleanup = () => {
      clearInterval(autoplay);
      visibility.disconnect();
      abort.abort();
      if (context) context.revert();
      if (trigger) trigger.kill();
      currentSection = null;
    };
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  };
})();
