(() => {
  const chapters = [
    { eyebrow:'INTELLIGENT AUTOMATION', title:'Make work flow.<br>Make room to grow.', description:'From lead follow-ups to reporting, we connect your tools and turn repetitive work into reliable, intelligent workflows.' },
    { eyebrow:'CUSTOMER CONVERSATIONS', title:'Every conversation.<br>A better connection.', description:'Help customers on WhatsApp and over the phone with AI that answers questions, qualifies enquiries and books appointments.' },
    { eyebrow:'CONNECTED SYSTEMS', title:'All your tools.<br>Working as one.', description:'Bring your CRM, apps and customer data together with custom integrations that keep your business in sync.' }
  ];
  const intro = { eyebrow:'THE INTELLIGENT WORKFLOW PLATFORM', title:'Build smarter.<br>Grow further.', description:'We connect your tools, automate repetitive work, and build intelligent systems that help your business move forward.' };
  function init(section) {
    if (!section || section.__dwInit) return;
    section.__dwInit = true;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const eyebrow = section.querySelector('[data-dw-eyebrow]');
    const title = section.querySelector('[data-dw-title]');
    const description = section.querySelector('[data-dw-description]');
    const cards = [...section.querySelectorAll('[data-dw-card]')];
    const buttons = [...section.querySelectorAll('[data-dw-nav]')];
    const start = section.querySelector('[data-dw-start]');
    let current = -2;
    let frame = 0;
    function render(index) {
      if (current === index) return;
      current = index;
      const data = index < 0 ? intro : chapters[index];
      eyebrow.textContent = data.eyebrow;
      title.innerHTML = data.title;
      description.textContent = data.description;
      const focus = index < 0 ? 1 : index;
      cards.forEach((card, i) => {
        const offset = i - focus;
        card.style.setProperty('--shift', `clamp(-600px, ${offset * 24}vw, 600px)`);
        card.style.setProperty('--shift-mobile', `${offset * 27}vw`);
        card.style.setProperty('--rotate-y', `${offset * -13}deg`);
        card.style.setProperty('--rotate-z', `${offset * 3}deg`);
        card.classList.toggle('is-active', i === focus);
      });
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    }
    function update() {
      frame = 0;
      if (reduced.matches) return;
      const rect = section.getBoundingClientRect();
      const span = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / span));
      const index = progress < .16 ? -1 : Math.min(2, Math.floor((progress - .16) / .28));
      render(index);
    }
    function scheduleUpdate() { if (!frame) frame = requestAnimationFrame(update); }
    function go(index) {
      if (reduced.matches) { render(index); return; }
      const top = section.getBoundingClientRect().top + window.scrollY;
      const span = Math.max(1, section.offsetHeight - window.innerHeight);
      const destination = top + span * (.24 + index * .28);
      if (window.lenis && typeof window.lenis.scrollTo === 'function') window.lenis.scrollTo(destination);
      else window.scrollTo({top:destination, behavior:'smooth'});
    }
    buttons.forEach((button, index) => button.addEventListener('click', () => go(index)));
    start.addEventListener('click', () => go(0));
    window.addEventListener('scroll', scheduleUpdate, {passive:true});
    window.addEventListener('resize', scheduleUpdate, {passive:true});
    render(-1);
    scheduleUpdate();
  }
  window.__rlInitIntro2 = () => document.querySelectorAll('#intro2-section').forEach(init);
  if (document.readyState === 'complete') window.__rlInitIntro2();
  else window.addEventListener('load', window.__rlInitIntro2, {once:true});
})();
