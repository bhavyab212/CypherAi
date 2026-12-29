
/* Cypher Ai device split — desktop page guard. */
(function () {
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('view') === 'desktop') { try { sessionStorage.setItem('cypher-view', 'desktop'); } catch (e) {} }
    if (sessionStorage.getItem('cypher-view') === 'desktop') return;
    var path = location.pathname;
    if (/^\/m(\/|$)/.test(path)) return;
    var ua = navigator.userAgent || '';
    if (/bot|crawl|spider|slurp|mediapartners|baidu|yandex|sogou|exabot|facebot|ia_archiver|ahrefs|semrush|mj12bot|dotbot|petalbot|bytespider|gptbot|claudebot|ccbot|anthropic|openai|perplexity|cohere|diffbot|webdriver|lighthouse|pagespeed|pingdom/i.test(ua)) return;
    var narrow = window.matchMedia('(max-width: 809.98px)').matches || Math.min(screen.width, screen.height) < 810;
    if (narrow) {
      location.replace('/m/work/rstate-automation/' + location.search + location.hash);
    }
  } catch (e) { /* never block rendering */ }
})();
