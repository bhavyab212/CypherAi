import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const arg = process.argv[2] ?? 'home';
const pages = JSON.parse(await readFile(path.join(root, 'src/pages/manifest.json'), 'utf8'));
const key = arg.replace(/^\/+|\/+$/g, '');
const entry = pages.find(page => page.output === `site/${key}/index.html`);
if (key !== 'home' && !entry) {
  console.error(`Unknown page: ${arg}\nAvailable: home, ${pages.map(page => page.output.slice(5, -11)).join(', ')}`);
  process.exitCode = 1;
} else {
  const manifest = key === 'home' ? 'src/homepage/manifest.json' : entry.manifest;
  const parts = JSON.parse(await readFile(path.join(root, manifest), 'utf8'));
  console.log(`Page: ${key}  |  Manifest: ${manifest}`);
  for (const part of parts) {
    if (part.type !== 'module') continue;
    const text = (await import(pathToFileURL(path.join(root, part.path)).href)).default;
    const headings = [...text.matchAll(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/gi)]
      .map(match => match[2].replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim())
      .filter(Boolean);
    if (headings.length) {
      for (const heading of headings) console.log(`  ${part.path}  —  ${heading.slice(0, 120)}`);
    }
  }
  console.log('For all markup and CSS/JavaScript parts, consult the manifest shown above.');
}
