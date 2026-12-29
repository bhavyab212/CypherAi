(function () {
  'use strict';

  // Only activate on fine-pointer desktop devices (never touch phones/tablets)
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)');
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer || !finePointer.matches || (reducedMotion && reducedMotion.matches)) return;

  var DROP_SIZE = 28;
  var active = false;
  var visible = false;
  var isDark = false;

  // Instant pointer target
  var targetX = 0;
  var targetY = 0;
  var lastX = 0;
  var lastY = 0;
  var hasMoved = false;

  // Spring state for velocity stretch, rotation, and click squish
  var scaleX = { v: 1, vel: 0, target: 1, k: 300, d: 15 };
  var scaleY = { v: 1, vel: 0, target: 1, k: 300, d: 15 };
  var rot = { v: 0, vel: 0, target: 0, k: 200, d: 20 };
  var clickScale = { v: 1, vel: 0, target: 1, k: 400, d: 12 };

  var resetTimer = null;
  var lastTime = performance.now();
  var rafId = 0;

  var root = document.createElement('div');
  root.className = 'lc-root';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML =
    '<div class="lc-drop">' +
      '<div class="lc-halo"></div>' +
      '<div class="lc-body">' +
        '<div class="lc-spec-primary"></div>' +
        '<div class="lc-spec-secondary"></div>' +
      '</div>' +
    '</div>';

  var dropEl = root.querySelector('.lc-drop');
  dropEl.style.width = DROP_SIZE + 'px';
  dropEl.style.height = DROP_SIZE + 'px';

  function mount() {
    if (!document.body.contains(root)) {
      document.body.appendChild(root);
    }
    document.documentElement.classList.add('lc-enabled');
  }

  function stepSpring(s, dt) {
    var force = (s.target - s.v) * s.k;
    s.vel += force * dt;
    s.vel *= Math.max(0, 1 - s.d * dt);
    s.v += s.vel * dt;
  }

  function isDarkSurface(el) {
    if (!el || !el.closest) return false;
    return !!el.closest('.studio-sidebar, .studio-mobile-bar, .studio-ql-card, .studio-invest-card, .studio-contact-card, .studio-auto-media, .studio-auto-card__img, .studio-auto-canvas, .studio-process-step-btn.is-active');
  }

  function tick(now) {
    var dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (active) {
      stepSpring(scaleX, dt);
      stepSpring(scaleY, dt);
      stepSpring(rot, dt);
      stepSpring(clickScale, dt);

      dropEl.style.transform =
        'translate3d(' + targetX + 'px,' + targetY + 'px,0) ' +
        'translate(-50%,-50%) ' +
        'rotate(' + rot.v.toFixed(2) + 'deg) ' +
        'scale(' + clickScale.v.toFixed(3) + ') ' +
        'scaleX(' + scaleX.v.toFixed(3) + ') ' +
        'scaleY(' + scaleY.v.toFixed(3) + ')';
    }

    rafId = requestAnimationFrame(tick);
  }

  function spawnRipple(x, y, dark) {
    var ring = document.createElement('div');
    ring.className = 'lc-ripple' + (dark ? ' is-dark' : '');
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    root.appendChild(ring);
    setTimeout(function () {
      if (ring.parentNode) ring.parentNode.removeChild(ring);
    }, 720);
  }

  function setVisibility(next) {
    if (visible === next) return;
    visible = next;
    dropEl.classList.toggle('is-visible', next);
  }

  function setTheme(nextDark) {
    if (isDark === nextDark) return;
    isDark = nextDark;
    dropEl.classList.toggle('is-dark', nextDark);
  }

  function onMouseMove(e) {
    targetX = e.clientX;
    targetY = e.clientY;

    if (!hasMoved) {
      hasMoved = true;
      lastX = targetX;
      lastY = targetY;
    }

    var dx = targetX - lastX;
    var dy = targetY - lastY;
    var speed = Math.sqrt(dx * dx + dy * dy);
    var stretch = Math.min(speed * 0.008, 0.3);

    if (speed > 1.5) {
      var angle = Math.atan2(dy, dx) * (180 / Math.PI);
      // Shortest angle interpolation
      var diff = ((angle - rot.v + 540) % 360) - 180;
      rot.target = rot.v + diff;
      scaleX.target = 1 + stretch;
      scaleY.target = 1 - stretch * 0.5;
    }

    lastX = targetX;
    lastY = targetY;

    clearTimeout(resetTimer);
    resetTimer = setTimeout(function () {
      scaleX.target = 1;
      scaleY.target = 1;
      rot.target = 0;
    }, 80);

    var el = document.elementFromPoint(e.clientX, e.clientY);
    if (el && el.closest && el.closest('[data-liquid-cursor]')) {
      setTheme(isDarkSurface(el));
      setVisibility(true);
    } else {
      setVisibility(false);
    }
  }

  function onMouseDown(e) {
    var el = document.elementFromPoint(e.clientX, e.clientY);
    if (!el || !el.closest || !el.closest('[data-liquid-cursor]')) return;
    var dark = isDarkSurface(el);
    clickScale.target = 0.6;
    setTimeout(function () { clickScale.target = 1.2; }, 100);
    setTimeout(function () { clickScale.target = 1; }, 250);
    spawnRipple(e.clientX, e.clientY, dark);
  }

  function onMouseLeave() {
    setVisibility(false);
  }

  function start() {
    mount();
    active = true;
    lastTime = performance.now();
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
