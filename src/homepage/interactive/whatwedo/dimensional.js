(() => {
  // The chapter names and descriptions come from the original capabilities section.
  const chapters = [
    { eyebrow:'PRACTICAL IMPACT', title:'Less manual work.<br>More momentum.', description:'Practical automation helps teams respond faster and spend more time on the work that matters.', steps:[['Find the friction','Start with the work that takes the most time.'],['Build the right flow','Turn repetitive tasks into a connected process.'],['See the difference','Give your team time back and improve response times.']] },
    { eyebrow:'N8N AUTOMATION', title:'Your tools.<br>Working together.', description:'Connect CRMs, spreadsheets, Slack, WhatsApp and other tools with custom n8n workflows.', steps:[['A trigger arrives','Start a workflow when something needs attention.'],['Connect the pieces','Route and transform information between your tools.'],['Move work forward','Update the right system and notify the right person.']] },
    { eyebrow:'CONSULTANT APPROACH', title:'From first idea<br>to working system.', description:'Work directly with the person building your automation, from strategy through deployment and support.', steps:[['Understand the work','Start with your goals and the process behind them.'],['Map a practical scope','Design the right solution for your team.'],['Build and improve','Launch together and keep refining as you grow.']] },
    { eyebrow:'AI INTEGRATION', title:'Intelligence where<br>you need it.', description:'Bring useful AI into everyday workflows, from understanding incoming requests to drafting responses.', steps:[['A request arrives','Collect the information your team needs.'],['AI adds context','Help sort, understand and prepare the next step.'],['Keep people in control','Route the work or review a draft before it goes out.']] },
    { eyebrow:'WORKFLOW OPTIMIZATION', title:'A smoother way<br>to get work done.', description:'Find bottlenecks, remove redundant steps and make the flow between people and tools more useful.', steps:[['Map the process','See how work moves through your business.'],['Find the friction','Identify repetition, delays and disconnected data.'],['Improve the flow','Make the next action simpler and clearer.']] },
    { eyebrow:'CONTINUOUS SCALING', title:'Built to grow<br>with your business.', description:'Create reliable workflows that can evolve as your team, tools and workload change.', steps:[['Start with what matters','Build around your current priorities.'],['Connect the system','Keep your processes consistent as activity grows.'],['Refine over time','Adapt the workflow as your needs change.']] },
    { eyebrow:'SEAMLESS APIS', title:'Connect the tools<br>you already use.', description:'Bring your CRM, marketing platforms and internal data together through custom API connections.', steps:[['Connect a source','Start with the applications your team uses.'],['Move data securely','Create a clear handoff between systems.'],['Keep everything in sync','Put the right information where it is needed.']] }
  ];
  const INTRO = 1, CHAPTER = 5, FINALE_AT = INTRO + (chapters.length - 1) * CHAPTER + 4.2, TOTAL = FINALE_AT + .8;
  let currentSection = null;
  let cleanup = null;
  window.__rlInitWhatWeDo = function () {
    const section = document.getElementById('wwd-section');
    if (!section || section === currentSection) return;
    if (cleanup) cleanup();
    currentSection = section;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const intro = section.querySelector('[data-cdf-intro]');
    const copy = section.querySelector('[data-cdf-copy]');
    const finale = section.querySelector('[data-cdf-finale]');
    const eyebrow = section.querySelector('[data-cdf-eyebrow]');
    const title = section.querySelector('[data-cdf-title]');
    const description = section.querySelector('[data-cdf-description]');
    const steps = section.querySelector('[data-cdf-steps]');
    const panels = [...section.querySelectorAll('[data-cdf-panel]')];
    const nav = section.querySelector('.cdf-nav');
    const buttons = [...section.querySelectorAll('[data-cdf-nav]')];
    const start = section.querySelector('[data-cdf-start]');
    const controller = new AbortController();
    if (reduced.matches) {
      section.classList.add('cdf-reduced');
      const reading = document.createElement('div'); reading.className = 'cdf-reading';
      const heading = document.createElement('h2'); heading.textContent = 'Less busywork. More possibility.';
      const lead = document.createElement('p'); lead.textContent = 'Practical AI and connected workflows, built around your business.';
      reading.append(heading, lead);
      chapters.forEach(chapter => {
        const article = document.createElement('article');
        const label = document.createElement('p'); label.className = 'cdf-eyebrow'; label.textContent = chapter.eyebrow;
        const headline = document.createElement('h3'); headline.innerHTML = chapter.title;
        const summary = document.createElement('p'); summary.textContent = chapter.description;
        const list = document.createElement('ul');
        chapter.steps.forEach(step => { const li = document.createElement('li'); const strong = document.createElement('strong'); strong.textContent = step[0]; li.append(strong, document.createTextNode(` — ${step[1]}`)); list.appendChild(li); });
        article.append(label, headline, summary, list); reading.appendChild(article);
      });
      const contact = document.createElement('a'); contact.href = '/contact/?from=Capabilities&path=/'; contact.textContent = 'Plan your first workflow ↗'; reading.appendChild(contact);
      section.appendChild(reading);
      cleanup = () => { controller.abort(); reading.remove(); section.classList.remove('cdf-reduced'); currentSection = null; };
      return;
    }
    let active = -2, frame = 0, pinTrigger = null, selectedByClick = null, clickMotionStart = 0;

    function render(index) {
      if (active === index) return;
      active = index;
      const isChapter = index >= 0 && index < chapters.length;
      const isFinale = index >= chapters.length;
      section.classList.toggle('is-engaged', isChapter);
      section.classList.toggle('is-finale', isFinale);
      intro.hidden = index !== -1;
      copy.hidden = !isChapter;
      finale.hidden = !isFinale;
      if (isChapter) {
        const chapter = chapters[index];
        eyebrow.textContent = chapter.eyebrow;
        title.innerHTML = chapter.title;
        description.textContent = chapter.description;
        steps.replaceChildren(...chapter.steps.map(step => {
          const li = document.createElement('li');
          const dot = document.createElement('span'); dot.setAttribute('aria-hidden','true'); dot.textContent = '•';
          const text = document.createElement('div');
          const heading = document.createElement('b'); heading.textContent = step[0];
          const body = document.createElement('p'); body.textContent = step[1];
          text.append(heading, body); li.append(dot, text); return li;
        }));
        if (!reduced.matches && copy.animate) copy.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}], {duration:550,easing:'cubic-bezier(.22,1,.36,1)'});
      }
      panels.forEach((panel, i) => panel.classList.toggle('is-active', isChapter && i === index));
      buttons.forEach((button, i) => {
        if (isChapter && i === index) button.setAttribute('aria-current','step');
        else button.removeAttribute('aria-current');
      });
      if (isChapter && nav.scrollWidth > nav.clientWidth) {
        const button = buttons[index];
        nav.scrollTo({left:button.offsetLeft - nav.offsetLeft - (nav.clientWidth - button.offsetWidth) / 2, behavior:reduced.matches ? 'instant' : 'smooth'});
      }
    }
    function chapterAt(time) {
      if (time < INTRO - .3) return -1;
      if (time >= FINALE_AT) return chapters.length;
      return Math.min(chapters.length - 1, Math.max(0, Math.floor((time - INTRO) / CHAPTER)));
    }
    const clamp = value => Math.max(0, Math.min(1, value));
    function animateNodes(index, localTime) {
      if (index < 0 || index >= panels.length) return;
      const panel = panels[index];
      panel.querySelectorAll('[data-cdf-step]').forEach(node => {
        const step = Number(node.dataset.cdfStep);
        const elapsed = localTime - (.4 + step * .9);
        const lift = reduced.matches ? 0 : clamp(elapsed / .28) * (1 - clamp((elapsed - .45) / .25));
        const face = node.querySelector('.cdf-node-face');
        const glow = node.querySelector('.cdf-node-glow');
        face.style.transform = `translate3d(0, ${-8 * lift}px, ${45 * lift}px) scale(${1 + .04 * lift})`;
        glow.style.opacity = String(lift);
      });
      const signal = panel.querySelector('.cdf-signal');
      if (signal) signal.style.strokeDashoffset = String(-290 * clamp((localTime - .3) / 3.4));
      [...steps.children].forEach((item,i) => {
        const elapsed = localTime - (.4 + i * .9);
        item.classList.toggle('is-current', elapsed >= 0 && elapsed < .9);
        item.classList.toggle('is-done', elapsed >= .9);
      });
    }
    function sync(progress) {
      const time = Math.max(0, Math.min(1, progress)) * TOTAL;
      const index = selectedByClick === null ? chapterAt(time) : selectedByClick;
      render(index);
      if (index >= 0 && index < chapters.length) {
        const local = selectedByClick === null ? time - (INTRO + index * CHAPTER) : (performance.now() - clickMotionStart) / 800;
        animateNodes(index, local);
      }
    }
    function update() {
      frame = 0;
      if (reduced.matches) return;
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      sync(pinTrigger ? pinTrigger.progress : clamp(-rect.top / travel));
      if (selectedByClick !== null && performance.now() - clickMotionStart < 3200) schedule();
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }
    function go(index) {
      selectedByClick = index;
      clickMotionStart = performance.now();
      render(index);
      animateNodes(index, 0);
      schedule();
      if (reduced.matches) return;
      const top = pinTrigger ? pinTrigger.start : section.getBoundingClientRect().top + window.scrollY;
      const travel = pinTrigger ? pinTrigger.end - pinTrigger.start : Math.max(1, section.offsetHeight - window.innerHeight);
      const destination = top + travel * ((INTRO + index * CHAPTER + .6) / TOTAL);
      if (window.lenis && typeof window.lenis.scrollTo === 'function') window.lenis.scrollTo(destination, {immediate:true, force:true});
      window.scrollTo({top:destination, behavior:'instant'});
      if (window.ScrollTrigger) window.ScrollTrigger.update();
    }
    function drawWires(panel) {
      const canvas = panel.querySelector('.cdf-canvas');
      const svg = panel.querySelector('.cdf-edges');
      const nodes = [...panel.querySelectorAll('.cdf-workflow-node')];
      if (!canvas.clientWidth || !canvas.clientHeight) return;
      svg.setAttribute('viewBox', `0 0 ${canvas.clientWidth} ${canvas.clientHeight}`);
      const point = (node, side) => ({x:node.offsetLeft + (side === 'right' ? node.offsetWidth : 0), y:node.offsetTop + node.offsetHeight / 2});
      const paths = [[0,1],[1,2],[1,3]].map(([from,to]) => {
        const a = point(nodes[from], 'right'), b = point(nodes[to], 'left'), mid = (a.x + b.x) / 2;
        return `M${a.x} ${a.y} C${mid} ${a.y},${mid} ${b.y},${b.x} ${b.y}`;
      }).join(' ');
      panel.querySelector('.cdf-main-wire').setAttribute('d',paths);
      panel.querySelector('.cdf-signal').setAttribute('d',paths);
    }
    const resizeObserver = new ResizeObserver(() => {
      panels.forEach(drawWires);
      const fit = Math.min(.75, Math.max(.2, section.clientWidth * .85 / 800));
      section.style.setProperty('--cdf-stage-scale',String(fit));
    });
    panels.forEach(panel => resizeObserver.observe(panel.querySelector('.cdf-canvas')));
    resizeObserver.observe(section);
    if (!reduced.matches && window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      section.classList.add('cdf-gsap');
      pinTrigger = window.ScrollTrigger.create({
        trigger:section, start:'top top', end:() => `+=${Math.round(Math.min(window.innerHeight * 1.35,1350) * chapters.length)}`,
        pin:true, pinSpacing:true, scrub:.65, anticipatePin:1, invalidateOnRefresh:true,
        onUpdate:self => sync(self.progress)
      });
    }
    buttons.forEach((button,index) => button.addEventListener('click', () => go(index), {signal:controller.signal}));
    start.addEventListener('click', () => go(0), {signal:controller.signal});
    window.addEventListener('scroll', schedule, {passive:true,signal:controller.signal});
    const resumeScroll = () => { selectedByClick = null; };
    window.addEventListener('wheel', resumeScroll, {passive:true,signal:controller.signal});
    window.addEventListener('touchmove', resumeScroll, {passive:true,signal:controller.signal});
    window.addEventListener('pointerdown', resumeScroll, {passive:true,signal:controller.signal});
    window.addEventListener('keydown', event => { if (['PageDown','PageUp','ArrowDown','ArrowUp',' '].includes(event.key)) resumeScroll(); }, {signal:controller.signal});
    window.addEventListener('resize', schedule, {passive:true,signal:controller.signal});
    if (window.gsap && window.gsap.ticker) window.gsap.ticker.add(schedule);
    render(-1);
    schedule();
    cleanup = () => {
      controller.abort(); resizeObserver.disconnect();
      if (frame) cancelAnimationFrame(frame);
      if (window.gsap && window.gsap.ticker) window.gsap.ticker.remove(schedule);
      if (pinTrigger) pinTrigger.kill();
      section.classList.remove('cdf-gsap');
      currentSection = null;
    };
    if (window.ScrollTrigger) requestAnimationFrame(() => window.ScrollTrigger.refresh());
  };
})();
