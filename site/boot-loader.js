(function () {
  'use strict';

  var loader = document.getElementById('phantom-boot-loader');
  if (!loader) return;

  // Skip the logo splash loader when returning seamlessly from the Studio (/work/)
  // or when the caller explicitly requested a no-splash transition.
  try {
    var skip = window.sessionStorage && window.sessionStorage.getItem('cypher-skip-boot') === '1';
    if (skip) window.sessionStorage.removeItem('cypher-skip-boot');
    var ref = document.referrer || '';
    var origin = (window.location && window.location.origin) || '';
    var fromStudio = !!(origin && ref && (
      ref.indexOf(origin + '/work') === 0 ||
      ref.indexOf(origin + '/m/work') === 0
    ));
    if (skip || fromStudio) {
      window.__pblReleased = true;
      if (loader.parentNode) loader.parentNode.removeChild(loader);
      return;
    }
  } catch (e) {}

  var bar = document.getElementById('pbl-progress-bar');
  var text = document.getElementById('pbl-percentage');
  var finished = false;
  var pending = 0;
  var completed = 0;

  function progress() {
    if (finished) return;
    // Reserve 100% for the actual handoff, including the document and injected sections.
    var value = pending + completed ? Math.min(95, Math.round(95 * completed / (pending + completed))) : 0;
    if (bar) bar.style.width = value + '%';
    if (text) text.textContent = value + '%';
  }

  function track(promise) {
    pending++;
    progress();
    return Promise.resolve(promise).catch(function () {}).then(function () {
      pending--;
      completed++;
      progress();
    });
  }

  function finish() {
    if (finished) return;
    finished = true;
    window.__pblReleased = true;
    if (bar) bar.style.width = '100%';
    if (text) text.textContent = '100%';
    loader.classList.add('pbl-fade-out');
    setTimeout(function () {
      if (loader.parentNode) loader.parentNode.removeChild(loader);
    }, 650);
  }

  // Never leave a visitor blocked because an asset, third-party script or
  // injected section failed or is taking too long.
  setTimeout(finish, 12000);

  function imageReady(img) {
    if (img.complete) return Promise.resolve();
    return new Promise(function (resolve) {
      img.addEventListener('load', resolve, { once: true });
      img.addEventListener('error', resolve, { once: true });
      // Load page images now, including lazy images below the fold.
      if (img.loading === 'lazy') img.loading = 'eager';
      if (img.complete) resolve();
    });
  }

  var pageLoaded = new Promise(function (resolve) {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', resolve, { once: true });
  });

  track(pageLoaded).then(function () {
    // Homepage sections are injected after window.load. Wait for their DOM
    // before collecting images; other pages have no injection promise.
    return track(window.__cypherSectionsReady || Promise.resolve());
  }).then(function () {
    if (finished) return;
    var tasks = Array.prototype.map.call(document.querySelectorAll('img'), function (img) {
      return track(imageReady(img));
    });
    if (document.fonts && document.fonts.ready) tasks.push(track(document.fonts.ready));
    return Promise.all(tasks);
  }).then(finish, finish);
})();
