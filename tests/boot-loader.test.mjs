import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../site/boot-loader.js', import.meta.url), 'utf8');

function setup() {
  const listeners = new Map();
  const timers = [];
  const classes = new Set();
  const image = { complete: false, naturalWidth: 0, currentSrc: '/hero.png', addEventListener(type, fn) { listeners.set(`image:${type}`, fn); } };
  const loader = { querySelector() { return null; }, classList: { add(name) { classes.add(name); } }, parentNode: { removeChild() { loader.removed = true; } } };
  const bar = { style: {} }, text = { textContent: '' };
  const nodes = { 'phantom-boot-loader': loader, 'pbl-progress-bar': bar, 'pbl-percentage': text };
  const doc = { readyState: 'loading', fonts: { ready: Promise.resolve() }, getElementById(id) { return nodes[id]; }, querySelectorAll(selector) { return selector === 'img' ? [image] : []; }, querySelector() { return null; }, addEventListener(type, fn) { listeners.set(`document:${type}`, fn); } };
  const win = { addEventListener(type, fn) { listeners.set(`window:${type}`, fn); }, setTimeout(fn, delay) { timers.push({fn, delay}); return timers.length; }, clearTimeout() {} };
  const ctx = { window: win, document: doc, setTimeout: win.setTimeout, clearTimeout: win.clearTimeout, Promise, console, Element: class { animate() {} }, performance: { now: () => 0 }, requestAnimationFrame() {}, Image: class { set src(value) { this.value = value; } } };
  vm.runInNewContext(source, ctx);
  return { listeners, timers, classes, loader, image, text, win };
}
async function flush() { for (let i = 0; i < 12; i++) await Promise.resolve(); }

test('loader waits for document load and page images before dismissal', async () => {
  const s = setup();
  s.listeners.get('document:DOMContentLoaded')?.();
  await flush();
  assert.equal(s.classes.has('pbl-fade-out'), false);
  s.listeners.get('window:load')?.();
  await flush();
  assert.equal(s.classes.has('pbl-fade-out'), false, 'pending image keeps loader visible');
  s.image.complete = true; s.image.naturalWidth = 100;
  s.listeners.get('image:load')?.();
  await flush();
  assert.equal(s.classes.has('pbl-fade-out'), true);
  assert.equal(s.text.textContent, '100%');
});

test('loader waits for asynchronously injected sections before checking their images', async () => {
  const s = setup();
  let resolveSections;
  s.win.__cypherSectionsReady = new Promise(resolve => { resolveSections = resolve; });
  s.listeners.get('window:load')();
  await flush();
  assert.equal(s.classes.has('pbl-fade-out'), false);
  resolveSections();
  await flush();
  assert.equal(s.classes.has('pbl-fade-out'), false);
  s.listeners.get('image:error')();
  await flush();
  assert.equal(s.classes.has('pbl-fade-out'), true, 'failed images do not strand visitors');
});

test('watchdog dismisses loader even if document never finishes loading', () => {
  const s = setup();
  const watchdog = s.timers.find(t => t.delay >= 8000 && t.delay <= 20000);
  assert.ok(watchdog, 'bounded watchdog is installed immediately');
  watchdog.fn();
  assert.equal(s.classes.has('pbl-fade-out'), true);
});
