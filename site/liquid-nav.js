(function () {
  'use strict';
  var isMobileTree = /^\/m(\/|$)/.test(window.location.pathname);
  var workHref = isMobileTree ? '/m/work/' : '/work/';
  var items = [
    { id: 'hero', label: 'Home', icon: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5M9.5 21v-7h5v7"/>' },
    { id: 'wwd-section', label: 'Services', icon: '<path d="M12 2.5 14.2 8l5.8 2.3-5.8 2.2L12 18l-2.2-5.5L4 10.3 9.8 8 12 2.5Z"/><path d="M19 16v5M16.5 18.5h5"/>' },
    { id: 'work-route', href: workHref, label: 'Work', icon: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>' },
    { id: 'about-1', label: 'About', icon: '<circle cx="12" cy="8" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/>' }
  ];
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var scrollingToTarget = false;
  var scrollTimer;
  var nav = document.createElement('nav');
  nav.className = 'cypher-liquid-nav';
  nav.setAttribute('aria-label', 'Homepage sections');
  var drop = document.createElement('span');
  drop.className = 'cypher-liquid-nav__drop';
  drop.setAttribute('aria-hidden', 'true');
  nav.appendChild(drop);
  var links = items.map(function (item) {
    var link = document.createElement('a');
    link.href = item.href ? item.href : ('#' + item.id);
    link.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + item.icon + '</svg><span>' + item.label + '</span>';
    link.addEventListener('click', function (event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (item.href) {
        event.preventDefault();
        event.stopPropagation();
        activate(link);
        window.location.href = item.href;
        return;
      }
      var section = document.getElementById(item.id);
      if (!section) return;
      event.preventDefault();
      event.stopPropagation();
      activate(link);
      scrollingToTarget = true;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () { scrollingToTarget = false; sync(); }, reduced.matches ? 0 : 1200);
      if (location.hash !== '#' + item.id) history.pushState(null, '', '#' + item.id);
      var offset = window.matchMedia('(min-width: 810px)').matches && item.id !== 'hero' ? 100 : 0;
      var destination = Math.max(0, section.getBoundingClientRect().top + window.scrollY - offset);
      if (window.lenis && typeof window.lenis.scrollTo === 'function') {
        window.lenis.scrollTo(destination, { immediate: reduced.matches });
      } else {
        window.scrollTo({ top: destination, behavior: reduced.matches ? 'auto' : 'smooth' });
      }
    });
    nav.appendChild(link);
    return link;
  });
  function activate(link) {
    links.forEach(function (candidate) {
      if (candidate === link) candidate.setAttribute('aria-current', 'location');
      else candidate.removeAttribute('aria-current');
    });
    drop.style.setProperty('--liquid-width', link.offsetWidth + 'px');
    drop.style.setProperty('--liquid-x', link.offsetLeft + 'px');
  }
  function sync() {
    var chosen = 0;
    var threshold = window.innerHeight * .32;
    items.forEach(function (item, index) {
      if (item.href) return;
      var section = document.getElementById(item.id);
      if (section && section.getClientRects().length && section.getBoundingClientRect().top <= threshold) chosen = index;
    });
    activate(links[chosen]);
  }
  function mount() {
    document.body.appendChild(nav);
    activate(links[Math.max(0, items.findIndex(function (item) { return '#' + item.id === location.hash; }))]);
    requestAnimationFrame(sync);
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { if (!scrollingToTarget) sync(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', sync, { passive: true });
    window.addEventListener('popstate', function () {
      var target = document.getElementById(location.hash.slice(1) || 'hero');
      if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });
      sync();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
