(() => {
  if (window.__cypherDiscovery) return;
  window.__cypherDiscovery = true;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const waveSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  waveSvg.setAttribute('aria-hidden', 'true');
  waveSvg.setAttribute('width', '0');
  waveSvg.setAttribute('height', '0');
  waveSvg.style.position = 'absolute';
  waveSvg.innerHTML = '<defs><clipPath id="cypher-wave-clip" clipPathUnits="objectBoundingBox"><path d="M 0 1.02 L 1 1.02 L 1 1.1 L 0 1.1 Z"/></clipPath></defs>';
  document.body.appendChild(waveSvg);
  const wavePath = waveSvg.querySelector('path');
  const root = document.createElement('section');
  root.id = 'cypher-discovery';
  root.setAttribute('aria-label', 'Discover Cypher AI');
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = `
    <button class="cd-close" type="button" aria-label="Close and return to homepage">×</button>
    <div class="cd-screen">
      <div class="cd-message"></div>
      <div class="cd-writing" aria-label="What Cypher AI does"><div class="cd-writing-grid"></div></div>
      <canvas class="cd-flight" aria-hidden="true"></canvas>
      <form class="cd-prompt" data-intensity="high">
        <span class="cd-agent-mark" aria-hidden="true">@</span>
        <textarea aria-label="Your message" placeholder="Ask us anything…">What do we do?</textarea>
        <div class="cd-prompt-options"><span class="cd-agent-label">Cypher AI Agent</span><label class="cd-intensity"><span class="cd-sr-only">Animation intensity</span><select aria-label="Animation intensity"><option value="low">Low</option><option value="high" selected>High</option><option value="max">Max</option></select></label></div>
        <span class="cd-send-cue" aria-hidden="true">Tap to discover</span>
        <button class="cd-send" type="submit" aria-label="Send message">↑</button>
        <canvas class="cd-mound" aria-hidden="true"></canvas>
        <span class="cd-status" aria-live="polite">Creating response</span>
        <button class="cd-finish" type="button" aria-label="Show full response now"></button>
        <button class="cd-explore" type="button" hidden><span>Click to explore more</span><span class="cd-explore-arrow" aria-hidden="true">↓</span></button>
      </form>
    </div><div class="cd-blackout" aria-hidden="true"></div>`;
  document.body.appendChild(root);
  const form = root.querySelector('form');
  const input = root.querySelector('textarea');
  const intensity = root.querySelector('.cd-intensity select');
  intensity.addEventListener('change', () => { form.dataset.intensity = intensity.value; });
  const message = root.querySelector('.cd-message');
  const writing = root.querySelector('.cd-writing');
  const grid = root.querySelector('.cd-writing-grid');
  const mound = root.querySelector('.cd-mound');
  const flight = root.querySelector('.cd-flight');
  const moundCtx = mound.getContext('2d');
  const flightCtx = flight.getContext('2d');
  const status = root.querySelector('.cd-status');
  const finish = root.querySelector('.cd-finish');
  const explore = root.querySelector('.cd-explore');
  const content = [
    { kicker:'Hello, we’re Cypher AI', heading:'We help businesses grow.', copy:'Intelligent systems for more time, better conversations and greater momentum.' },
    { kicker:'01 / Systems', heading:'Automation', copy:'We connect your tools and automate the repetitive work that slows your team down—from lead follow-ups and approvals to reporting and operations.' },
    { kicker:'02 / Visibility', heading:'AI SEO', copy:'We bring search strategy, technical improvements and content automation together to help more customers find you.' },
    { kicker:'03 / Conversations', heading:'WhatsApp', copy:'We create intelligent WhatsApp workflows that respond to enquiries, qualify leads, book appointments and keep conversations moving.' },
    { kicker:'04 / Conversations', heading:'Voice agents', copy:'AI voice agents answer calls, respond to questions and help customers book appointments, day or night.' },
    { kicker:'05 / Connections', heading:'CRM & APIs', copy:'We connect your CRM, customer data and business tools so your team has the right information when it needs it.' },
    { kicker:'06 / Intelligence', heading:'AI integration', copy:'We bring practical AI into the tools and workflows your team already uses.' },
    { kicker:'07 / Custom systems', heading:'Custom workflows', copy:'We design workflows around the way your business actually works.' },
    { kicker:'08 / Efficiency', heading:'Process optimization', copy:'We identify bottlenecks and make everyday operations flow more smoothly.' },
    { kicker:'09 / Partnership', heading:'Strategy & support', copy:'From the first plan to ongoing improvements, we build alongside your team.' },
    { kicker:'10 / Growth', heading:'Lead qualification', copy:'Capture and qualify enquiries so promising opportunities reach your team.' },
    { kicker:'11 / Scheduling', heading:'Appointment booking', copy:'Make it easier for customers to schedule calls and appointments.' },
    { kicker:'12 / Operations', heading:'Reporting & alerts', copy:'Keep your team informed with automated updates, alerts and reports.' }
  ];
  let opened = false;
  let closed = false;
  let answering = false;
  let responseComplete = false;
  let leaving = false;
  let touchY = 0;
  let waveFrame;
  let revealTimers = [];
  let startTime = 0;
  let oldHtmlOverflow = '';
  let oldBodyOverflow = '';
  let oldBodyLayout = null;
  let frozenScrollY = 0;
  let restartLenis = false;
  const travelers = [];
  let lastShown = 0;
  let mapScale = 1;
  let connectionSvg;
  let connections = [];
  const glyphs = ['·','∙','˙','+','×','*'];
  const grains = Array.from({length:260}, () => ({
    x:Math.random(), y:Math.random(), phase:Math.random() * Math.PI * 2,
    size:Math.random() * 4 + 4, glyph:glyphs[Math.floor(Math.random() * glyphs.length)]
  }));

  function animateWave() {
    if (reducedMotion.matches) {
      wavePath.setAttribute('d', 'M 0 0 L 1 0 L 1 1 L 0 1 Z');
      root.classList.add('is-settled');
      return;
    }
    let start;
    function frame(now) {
      if (!opened) return;
      if (start === undefined) start = now;
      const p = Math.min((now - start) / 1700, 1);
      const rise = p * p * (3 - 2 * p);
      const edge = 1.02 - 1.12 * rise;
      const crest = edge - .20 * Math.sin(Math.PI * p);
      wavePath.setAttribute('d', `M 0 ${edge} C .2 ${edge} .29 ${crest} .5 ${crest} C .71 ${crest} .8 ${edge} 1 ${edge} L 1 1.1 L 0 1.1 Z`);
      if (p < 1) waveFrame = requestAnimationFrame(frame);
      else root.classList.add('is-settled');
    }
    waveFrame = requestAnimationFrame(frame);
  }
  function open() {
    if (opened || closed) return;
    opened = true;
    oldHtmlOverflow = document.documentElement.style.overflow;
    oldBodyOverflow = document.body.style.overflow;
    frozenScrollY = window.scrollY;
    oldBodyLayout = {
      position:document.body.style.position, top:document.body.style.top,
      left:document.body.style.left, right:document.body.style.right, width:document.body.style.width
    };
    document.documentElement.style.overflow = 'hidden';
    Object.assign(document.body.style, {overflow:'hidden', position:'fixed', top:`-${frozenScrollY}px`, left:'0', right:'0', width:'100%'});
    if (window.lenis && typeof window.lenis.stop === 'function' && !window.lenis.isStopped) {
      window.lenis.stop();
      restartLenis = true;
    }
    root.classList.add('is-visible');
    root.setAttribute('aria-hidden', 'false');
    animateWave();
  }
  function stopTimers() { revealTimers.forEach(clearTimeout); revealTimers = []; }
  function restorePage() {
    document.documentElement.style.overflow = oldHtmlOverflow;
    document.body.style.overflow = oldBodyOverflow;
    if (oldBodyLayout) Object.assign(document.body.style, oldBodyLayout);
    window.scrollTo({top:frozenScrollY, behavior:'instant'});
    if (restartLenis && window.lenis && typeof window.lenis.start === 'function') window.lenis.start();
    restartLenis = false;
  }
  function close() {
    closed = true;
    opened = false;
    stopTimers();
    cancelAnimationFrame(waveFrame);
    root.classList.remove('is-visible', 'is-settled');
    root.setAttribute('aria-hidden', 'true');
    restorePage();
  }
  function makeWords(element, text) {
    (text.match(/\S+\s*/g) || []).forEach(word => {
      const span = document.createElement('span');
      span.className = 'cd-word';
      span.textContent = word;
      element.appendChild(span);
    });
  }
  function prepareResponse() {
    connectionSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    connectionSvg.classList.add('cd-connections');
    connectionSvg.setAttribute('aria-hidden', 'true');
    grid.appendChild(connectionSvg);
    content.forEach((item, index) => {
      const block = document.createElement('article');
      block.className = index ? `cd-block cd-node cd-node-${index}` : 'cd-block cd-root-node';
      const kicker = document.createElement('p'); kicker.className = 'cd-kicker';
      const heading = document.createElement('h2'); heading.className = 'cd-heading';
      makeWords(kicker, item.kicker); makeWords(heading, item.heading);
      if (index === 0) {
        const copy = document.createElement('p'); copy.className = 'cd-copy';
        makeWords(copy, item.copy);
        block.append(kicker, heading, copy);
      } else {
        const copy = document.createElement('p');
        copy.className = 'cd-node-detail';
        makeWords(copy, item.copy);
        block.append(kicker, heading, copy);
      }
      grid.appendChild(block);
      if (index > 0) {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('pathLength', '1');
        connectionSvg.appendChild(path);
        connections.push({ path, block, index });
      }
    });
    layoutNodes();
    updateConnections();
  }
  function layoutNodes() {
    const blocks = [...grid.querySelectorAll('.cd-node')];
    const rootNode = grid.querySelector('.cd-root-node');
    if (!rootNode || !blocks.length) return;
    const narrow = writing.clientWidth < 650;
    const width = grid.clientWidth;
    const gap = narrow ? 10 : 26;
    const columnCount = width >= 1100 ? 4 : 3;
    const laneWidth = (width - gap * (columnCount - 1)) / columnCount;
    const laneOrder = columnCount === 4
      ? [0, 3, 1, 2, 2, 0, 3, 1, 1, 3, 0, 2]
      : [0, 2, 1, 2, 0, 1, 0, 2, 1, 2, 0, 1];
    const widthFactors = [.88, .96, .91, .87, .95, .89, .95, .86, .93, .9, .88, .96];
    const offsets = [.08, .85, .45, .25, .65, .15, .75, .35, .55, .1, .9, .4];
    const wasBoxed = rootNode.classList.contains('is-boxed');
    rootNode.classList.add('is-boxed');
    const rootHeight = rootNode.offsetHeight;
    if (!wasBoxed) rootNode.classList.remove('is-boxed');
    const laneY = Array.from({length:columnCount}, (_, lane) => rootHeight + (narrow ? [18, 36, 25, 30][lane] : [32, 62, 46, 25][lane]));
    blocks.forEach((block, index) => {
      const lane = laneOrder[index];
      const cardWidth = Math.max(1, laneWidth * widthFactors[index]);
      block.style.width = `${cardWidth}px`;
      block.style.left = `${lane * (laneWidth + gap) + (laneWidth - cardWidth) * offsets[index]}px`;
      block.style.top = `${laneY[lane]}px`;
      laneY[lane] += block.offsetHeight + (narrow ? 15 : 28) + (index % 3) * (narrow ? 2 : 4);
    });
    grid.style.height = `${Math.ceil(Math.max(rootHeight, ...laneY) + 12)}px`;
    grid.style.minHeight = '0px';
    fitMap(lastShown, true);
  }
  function fitMap(count, reset = false) {
    const blocks = [...grid.querySelectorAll('.cd-node')];
    const rootNode = grid.querySelector('.cd-root-node');
    if (!rootNode) return;
    let bottom = rootNode.offsetTop + rootNode.offsetHeight;
    blocks.slice(0, count).forEach(block => { bottom = Math.max(bottom, block.offsetTop + block.offsetHeight); });
    const fit = Math.min(1, Math.max(0.1, (writing.clientHeight - 14) / (bottom + 12)));
    const gradual = Math.max(.95, 1 - count * .004);
    const target = Math.min(fit, gradual);
    mapScale = reset ? target : Math.min(mapScale, target);
    grid.style.setProperty('--map-scale', String(mapScale));
  }
  function updateConnections() {
    if (!connectionSvg) return;
    const bounds = grid.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const scale = bounds.width / grid.offsetWidth || 1;
    connectionSvg.setAttribute('viewBox', `0 0 ${grid.offsetWidth} ${grid.offsetHeight}`);
    const parent = grid.querySelector('.cd-root-node').getBoundingClientRect();
    connections.forEach(({path, block}) => {
      const child = block.getBoundingClientRect();
      const x1 = (parent.left + parent.width / 2 - bounds.left) / scale;
      const y1 = (parent.bottom - bounds.top) / scale;
      const x2 = (child.left + child.width / 2 - bounds.left) / scale;
      const y2 = (child.top - bounds.top) / scale;
      const curve = Math.max(18, (y2 - y1) * .6);
      // Offset aligned branches too, so every connection has a visible curve.
      const bend = Math.abs(x2 - x1) < 4 ? 24 : 0;
      path.setAttribute('d', `M ${x1} ${y1} C ${x1 + bend} ${y1 + curve}, ${x2 - bend} ${y2 - curve}, ${x2} ${y2}`);
      path.classList.toggle('is-drawn', block.classList.contains('is-started'));
    });
  }
  function completeResponse() {
    responseComplete = true;
    status.textContent = 'Response complete';
    finish.hidden = true;
    explore.hidden = false;
    root.classList.add('is-complete');
  }
  function revealEverything() {
    stopTimers();
    travelers.length = 0;
    root.querySelectorAll('.cd-block').forEach(block => block.classList.add('is-started'));
    root.querySelector('.cd-root-node').classList.add('is-boxed');
    lastShown = grid.querySelectorAll('.cd-node').length;
    fitMap(lastShown);
    root.querySelectorAll('.cd-word').forEach(word => word.classList.add('is-landed'));
    completeResponse();
  }
  function launchGrains(word) {
    const source = form.getBoundingClientRect();
    const target = word.getBoundingClientRect();
    const screen = root.getBoundingClientRect();
    const sx = source.left - screen.left + source.width * .48;
    const sy = source.bottom - screen.top - 20;
    const tx = target.left - screen.left + Math.min(target.width / 2, 50);
    const ty = target.top - screen.top + target.height / 2;
    for (let i = 0; i < 5; i++) travelers.push({
      sx:sx + (Math.random() - .5) * 35, sy:sy - Math.random() * 22,
      tx:tx + (Math.random() - .5) * 12, ty:ty + (Math.random() - .5) * 6,
      bend:(Math.random() - .5) * 150, start:performance.now() + i * 22,
      duration:550 + Math.random() * 130, size:.7 + Math.random() * 1.2
    });
  }
  function startResponse() {
    prepareResponse();
    if (reducedMotion.matches) { revealEverything(); return; }
    let delay = 1350;
    const blocks = [...grid.querySelectorAll('.cd-block')];
    blocks.forEach((block, index) => {
      revealTimers.push(setTimeout(() => {
        block.classList.add('is-started');
        if (index > 0) { lastShown = index; fitMap(lastShown); }
      }, delay));
      block.querySelectorAll('.cd-word').forEach(word => {
        const launchAt = delay;
        revealTimers.push(setTimeout(() => launchGrains(word), launchAt));
        revealTimers.push(setTimeout(() => word.classList.add('is-landed'), launchAt + 620));
        delay += index === 0 ? 85 : 55;
      });
      if (index === 0) {
        revealTimers.push(setTimeout(() => block.classList.add('is-boxed'), delay + 650));
        delay += 1650;
      } else {
        delay += 460;
      }
    });
    revealTimers.push(setTimeout(() => {
      completeResponse();
    }, delay + 700));
  }
  function exploreAutomate() {
    if (!responseComplete || leaving) return;
    const destination = document.getElementById('n3-scroll-cinema') || document.getElementById('intro');
    if (!destination) { close(); return; }
    leaving = true;
    stopTimers();
    root.classList.add('is-transitioning');
    const fadeOut = reducedMotion.matches ? 0 : 750;
    const settle = reducedMotion.matches ? 0 : 200;
    const fadeIn = reducedMotion.matches ? 0 : 1100;
    setTimeout(() => {
      closed = true;
      opened = false;
      restorePage();
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      const top = Math.max(0, destination.getBoundingClientRect().top + window.scrollY);
      if (window.lenis && typeof window.lenis.scrollTo === 'function') window.lenis.scrollTo(top, {immediate:true, force:true});
      window.scrollTo({top, behavior:'instant'});
      if (window.ScrollTrigger) window.ScrollTrigger.update();
      setTimeout(() => {
        if (window.ScrollTrigger) window.ScrollTrigger.update();
        root.classList.add('is-leaving');
        root.setAttribute('aria-hidden', 'true');
        setTimeout(() => {
          root.classList.remove('is-visible', 'is-settled', 'is-transitioning', 'is-leaving');
          leaving = false;
        }, fadeIn);
      }, settle);
    }, fadeOut);
  }
  window.addEventListener('wheel', event => {
    if (leaving || opened) { event.preventDefault(); event.stopImmediatePropagation(); return; }
    if (!closed && event.deltaY > 10 && window.scrollY < window.innerHeight * .8) {
      event.preventDefault(); event.stopImmediatePropagation(); open();
    }
  }, {passive:false, capture:true});
  window.addEventListener('touchstart', event => { touchY = event.touches[0].clientY; }, {passive:true});
  window.addEventListener('touchmove', event => {
    if (leaving || opened) { event.preventDefault(); event.stopImmediatePropagation(); return; }
    if (!closed && touchY - event.touches[0].clientY > 35 && window.scrollY < window.innerHeight * .8) {
      event.preventDefault(); event.stopImmediatePropagation(); open();
    }
  }, {passive:false, capture:true});
  window.addEventListener('keydown', event => {
    if (leaving) { if (['PageDown','PageUp','ArrowDown','ArrowUp',' '].includes(event.key)) event.preventDefault(); return; }
    if (event.key === 'Escape' && opened) { close(); return; }
    if (opened && ['PageDown','PageUp','ArrowDown','ArrowUp',' '].includes(event.key) && !/INPUT|TEXTAREA|SELECT|BUTTON/.test(document.activeElement.tagName)) { event.preventDefault(); return; }
    if (!opened && !closed && ['PageDown','ArrowDown',' '].includes(event.key) && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { event.preventDefault(); open(); }
  });
  window.addEventListener('resize', () => { if (answering && opened) layoutNodes(); }, {passive:true});
  root.querySelector('.cd-close').addEventListener('click', close);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (answering) return;
    const value = input.value.trim();
    if (!value) { input.focus(); return; }
    answering = true;
    const origin = input.getBoundingClientRect();
    message.textContent = value;
    message.classList.add('is-shown');
    const destination = message.getBoundingClientRect();
    root.classList.add('is-answering');
    input.disabled = true;
    if (!reducedMotion.matches && message.animate) message.animate([
      {transform:`translate(${origin.left + 22 - destination.left}px, ${origin.top + 20 - destination.top}px)`, backgroundColor:'transparent', opacity:1},
      {transform:'translate(0, 0)', backgroundColor:'#242424', opacity:1}
    ], {duration:1150, easing:'cubic-bezier(.22,1,.36,1)', fill:'both'});
    startTime = performance.now();
    startResponse();
  });
  input.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); form.requestSubmit(); } });
  finish.addEventListener('click', revealEverything);
  explore.addEventListener('click', exploreAutomate);

  function sizeCanvas(canvas, ctx) {
    const w = canvas.clientWidth, h = canvas.clientHeight, ratio = Math.min(devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) { canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); }
    ctx.setTransform(ratio,0,0,ratio,0,0); ctx.clearRect(0,0,w,h);
    return {w,h};
  }
  function draw(now) {
    if (opened && answering && moundCtx && flightCtx) {
      updateConnections();
      const {w,h} = sizeCanvas(mound, moundCtx);
      const visibleGrains = intensity.value === 'low' ? 100 : intensity.value === 'max' ? grains.length : 185;
      grains.slice(0, visibleGrains).forEach(g => {
        const x = (g.x - .5) * .78;
        const shape = Math.exp(-Math.pow(x * 5,2));
        const breath = reducedMotion.matches ? 1 : 1 + .12 * Math.sin(now * .002 + g.phase);
        moundCtx.fillStyle = `rgba(238,238,235,${.15 + shape * .5})`;
        moundCtx.font = `${g.size}px monospace`;
        moundCtx.fillText(g.glyph, w * (.5 + x), h - 8 - g.y * shape * 70 * breath);
      });
      sizeCanvas(flight, flightCtx);
      for (let i = travelers.length - 1; i >= 0; i--) {
        const p = travelers[i], t = (now - p.start) / p.duration;
        if (t < 0) continue;
        if (t >= 1) { travelers.splice(i,1); continue; }
        const eased = 1 - Math.pow(1 - t, 2);
        const x = p.sx + (p.tx - p.sx) * eased + Math.sin(Math.PI * t) * p.bend;
        const y = p.sy + (p.ty - p.sy) * eased - Math.sin(Math.PI * t) * 45;
        flightCtx.fillStyle = `rgba(255,255,250,${Math.sin(Math.PI*t) * .85})`;
        flightCtx.shadowColor = '#fff'; flightCtx.shadowBlur = 8;
        flightCtx.beginPath(); flightCtx.arc(x,y,p.size,0,Math.PI*2); flightCtx.fill();
      }
      flightCtx.shadowBlur = 0;
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();
