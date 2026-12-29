import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const root = new URL('../', import.meta.url);
const reference = JSON.parse(await readFile(new URL('./fixtures/restored-site-sha256.json', import.meta.url), 'utf8'));

test('desktop, mobile, and interactive outputs match the restored site baseline', async () => {
  for (const [file, expected] of Object.entries(reference)) {
    const actual = createHash('sha256').update(await readFile(new URL(file, root))).digest('hex');
    assert.equal(actual, expected, `${file} changed from the restored baseline`);
  }
});
