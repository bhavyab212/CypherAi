import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { assembleInteractiveAssets } from '../scripts/homepage-build.mjs';

test('interactive JavaScript and CSS sources reconstruct every existing asset', async () => {
  const assets = await assembleInteractiveAssets();
  assert.equal(assets.length, 14);
  for (const asset of assets) {
    const current = await readFile(new URL(`../${asset.output}`, import.meta.url));
    assert.ok(current.equals(asset.bytes), `${asset.output} differs`);
  }
});
