import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const sourceRoot = path.join(root, 'src');
const siteRoot = path.join(root, 'site');

function within(parent, relative) {
  const absolute = path.resolve(root, relative);
  if (!absolute.startsWith(parent + path.sep)) throw new Error(`Invalid path: ${relative}`);
  return absolute;
}

/** Assemble every non-home desktop page without reserializing its markup. */
export async function assemblePages() {
  const pages = JSON.parse(await readFile(path.join(sourceRoot, 'pages/manifest.json'), 'utf8'));
  const results = [];
  for (const page of pages) {
    within(siteRoot, page.output);
    const parts = JSON.parse(await readFile(within(sourceRoot, page.manifest), 'utf8'));
    const bytes = [];
    for (const part of parts) {
      const file = within(sourceRoot, part.path);
      if (part.type === 'raw') bytes.push(await readFile(file));
      else if (part.type === 'module') {
        const markup = (await import(pathToFileURL(file).href)).default;
        if (typeof markup !== 'string') throw new Error(`Invalid markup: ${part.path}`);
        bytes.push(Buffer.from(markup, 'utf8'));
      } else throw new Error(`Unknown source type: ${part.type}`);
    }
    results.push({ output: page.output, bytes: Buffer.concat(bytes) });
  }
  return results;
}

async function main() {
  const pages = await assemblePages();
  if (process.argv.includes('--check')) {
    for (const page of pages) {
      if (!(await readFile(within(siteRoot, page.output))).equals(page.bytes)) {
        throw new Error(`${page.output} differs from its source. Run npm run build:pages.`);
      }
    }
    console.log(`All ${pages.length} pages match their source files.`);
  } else {
    for (const page of pages) {
      const output = within(siteRoot, page.output);
      const current = await readFile(output).catch(error => {
        if (error.code === 'ENOENT') return null;
        throw error;
      });
      if (!current || !current.equals(page.bytes)) await writeFile(output, page.bytes);
      console.log(`Built ${page.output} (${page.bytes.length} bytes).`);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}
