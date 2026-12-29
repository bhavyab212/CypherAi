import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';

async function availablePort() {
  const probe = createServer();
  probe.listen(0, '127.0.0.1');
  await once(probe, 'listening');
  const port = probe.address().port;
  await new Promise((resolve, reject) => probe.close(error => error ? reject(error) : resolve()));
  return port;
}

test('server preserves desktop, mobile, crawler, redirect and verification contracts', async t => {
  const port = await availablePort();
  const server = spawn(process.execPath, ['server.mjs'], {
    cwd: new URL('../', import.meta.url),
    env: { ...process.env, PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  t.after(() => server.kill());
  let errorOutput = '';
  server.stderr.on('data', data => { errorOutput += data; });
  await Promise.race([
    once(server.stdout, 'data'),
    once(server, 'exit').then(() => { throw new Error(`Server exited: ${errorOutput}`); }),
  ]);
  const base = `http://127.0.0.1:${port}`;
  const request = (url, headers = {}) => fetch(base + url, { headers, redirect: 'manual' });

  const desktop = await request('/', { 'user-agent': 'Mozilla/5.0 desktop' });
  assert.equal(desktop.status, 200);
  const desktopText = await desktop.text();
  assert.ok(desktopText.includes('data-framer-hydrate-v2'));
  assert.ok(!desktopText.includes('href="/m/phone.css"'));

  const phone = await request('/', { 'user-agent': 'Mozilla/5.0 iPhone Mobile' });
  assert.equal(phone.status, 200);
  assert.ok((await phone.text()).includes('href="/m/phone.css"'));

  const crawler = await request('/', { 'user-agent': 'Googlebot/2.1 Mobile' });
  assert.equal(crawler.status, 200);
  assert.ok(!(await crawler.text()).includes('href="/m/phone.css"'));

  const redirect = await request('/work/strida/');
  assert.equal(redirect.status, 301);
  assert.equal(redirect.headers.get('location'), '/work/rstate-automation/');

  const verification = await request('/google1fb90fa00be09a3f.html');
  assert.equal(verification.status, 200);
  assert.deepEqual(Buffer.from(await verification.arrayBuffer()), await readFile(new URL('../site/google1fb90fa00be09a3f.html', import.meta.url)));
});
