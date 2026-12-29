(function () {
  'use strict';
  var canvas = document.querySelector('.contact-globe__canvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  if (!ctx) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var rotation = -0.8;
  var latitude = 0.2;
  var shapes = [];
  var width = 0, height = 0, radius = 0, centerX = 0, centerY = 0;
  var dragging = false, previousX = 0, visible = true, last = 0, frame = 0;
  var rad = Math.PI / 180;

  function resize() {
    var rect = canvas.getBoundingClientRect();
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width; height = rect.height;
    if (!width || !height) return;
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    radius = Math.min(width * .43, height * .71, 210);
    centerX = width * .5; centerY = height * .62;
    draw();
  }
  function project(lon, lat) {
    var l = lon * rad + rotation, p = lat * rad;
    var x = Math.cos(p) * Math.sin(l);
    var y = Math.sin(p) * Math.cos(latitude) - Math.cos(p) * Math.cos(l) * Math.sin(latitude);
    var z = Math.sin(p) * Math.sin(latitude) + Math.cos(p) * Math.cos(l) * Math.cos(latitude);
    return [centerX + radius * x, centerY - radius * y, z];
  }
  function line(points) {
    var drawing = false;
    ctx.beginPath();
    points.forEach(function (point) {
      var p = project(point[0], point[1]);
      if (p[2] <= 0) { drawing = false; return; }
      if (!drawing) { ctx.moveTo(p[0], p[1]); drawing = true; }
      else ctx.lineTo(p[0], p[1]);
    });
    ctx.stroke();
  }
  function draw() {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    ctx.beginPath(); ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(239,248,238,.58)'; ctx.fill();
    ctx.strokeStyle = 'rgba(83,132,99,.48)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.lineWidth = .65; ctx.strokeStyle = 'rgba(106,151,116,.22)';
    for (var lon = -180; lon < 180; lon += 30) {
      var meridian = []; for (var lat = -90; lat <= 90; lat += 3) meridian.push([lon, lat]); line(meridian);
    }
    for (var lat2 = -60; lat2 <= 60; lat2 += 30) {
      var parallel = []; for (var lon2 = -180; lon2 <= 180; lon2 += 3) parallel.push([lon2, lat2]); line(parallel);
    }
    ctx.lineWidth = .9; ctx.strokeStyle = 'rgba(65,113,80,.72)';
    shapes.forEach(line);
  }
  function tick(time) {
    frame = 0;
    if (!visible || document.hidden || reduce.matches) { last = 0; return; }
    if (last && !dragging) rotation += Math.min(time - last, 50) * .000085;
    last = time; draw(); frame = requestAnimationFrame(tick);
  }
  function start() { if (!frame && visible && !document.hidden && !reduce.matches) frame = requestAnimationFrame(tick); }
  canvas.addEventListener('pointerdown', function (e) { dragging = true; previousX = e.clientX; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', function (e) { if (!dragging) return; rotation += (e.clientX - previousX) * .009; previousX = e.clientX; draw(); });
  canvas.addEventListener('pointerup', function () { dragging = false; });
  canvas.addEventListener('pointercancel', function () { dragging = false; });
  canvas.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault(); rotation += e.key === 'ArrowRight' ? .18 : -.18; draw();
  });
  window.addEventListener('resize', resize, { passive:true });
  document.addEventListener('visibilitychange', start);
  reduce.addEventListener('change', function () { draw(); start(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; if (visible) start(); }, { threshold:0 }).observe(canvas);
  resize(); start();
  fetch('/repeatless-import/assets/global-land.geojson').then(function (response) {
    if (!response.ok) throw new Error('Map unavailable');
    return response.json();
  }).then(function (data) {
    data.features.forEach(function (feature) {
      var geometry = feature.geometry;
      if (!geometry) return;
      var polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.type === 'MultiPolygon' ? geometry.coordinates : [];
      polygons.forEach(function (polygon) { polygon.forEach(function (ring) { shapes.push(ring); }); });
    });
    draw();
  }).catch(function () { /* The latitude/longitude globe remains as a fallback. */ });
})();
