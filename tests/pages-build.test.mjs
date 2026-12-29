import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { assemblePages } from '../scripts/pages-build.mjs';

test('every assembled page matches the current served HTML byte for byte', async () => {
  const pages = await assemblePages();
  assert.equal(pages.length, 15);
  for (const page of pages) {
    const served = await readFile(new URL(`../${page.output}`, import.meta.url));
    assert.ok(page.bytes.equals(served), `${page.output} differs`);
  }
});
