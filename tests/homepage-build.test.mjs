import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { assembleHomepage } from '../scripts/homepage-build.mjs';

test('assembled homepage matches the generated file and retains Framer landmarks', async () => {
  const actual = await assembleHomepage();
  const original = await readFile(new URL('../site/index.html', import.meta.url));
  assert.deepEqual(actual, original);
  assert.match(actual.toString('utf8'), /data-framer-hydrate-v2/);
  assert.match(actual.toString('utf8'), /id="process"/);
});
