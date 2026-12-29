import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const manifestFile = path.join(projectRoot, 'src/homepage/manifest.json');
const homepageFile = path.join(projectRoot, 'site/index.html');

/** Assemble the original Framer document, keeping its hydration markup intact. */
export async function assembleHomepage() {
  const manifest = JSON.parse(await readFile(manifestFile, 'utf8'));
  const parts = [];
  for (const part of manifest) {
    const file = path.resolve(projectRoot, part.path);
    if (!file.startsWith(path.join(projectRoot, 'src', 'homepage') + path.sep) &&
        !file.startsWith(path.join(projectRoot, 'src', 'shared') + path.sep)) {
      throw new Error(`Invalid homepage source path: ${part.path}`);
    }
    if (part.type === 'raw') {
      parts.push(await readFile(file));
    } else if (part.type === 'module') {
      const content = (await import(pathToFileURL(file).href)).default;
      if (typeof content !== 'string') throw new Error(`Invalid markup fragment: ${part.path}`);
      parts.push(Buffer.from(content, 'utf8'));
    } else {
      throw new Error(`Unknown homepage source type: ${part.type}`);
    }
  }
  return Buffer.concat(parts);
}

/** Reassemble site-owned interactive assets without changing their execution order. */
export async function assembleInteractiveAssets() {
  const manifest = JSON.parse(await readFile(path.join(projectRoot, 'src/homepage/interactive-assets.json'), 'utf8'));
  const results = [];
  for (const asset of manifest) {
    const output = path.resolve(projectRoot, asset.output);
    if (!output.startsWith(path.join(projectRoot, 'site', 'repeatless-import') + path.sep)) {
      throw new Error(`Invalid interactive output path: ${asset.output}`);
    }
    const parts = [];
    for (const source of asset.sources) {
      const file = path.resolve(projectRoot, source);
      if (!file.startsWith(path.join(projectRoot, 'src', 'homepage', 'interactive') + path.sep)) {
        throw new Error(`Invalid interactive source path: ${source}`);
      }
      parts.push(await readFile(file));
    }
    results.push({ output: asset.output, bytes: Buffer.concat(parts) });
  }
  return results;
}

async function main() {
  const result = await assembleHomepage();
  const sectionManifest = JSON.parse(await readFile(path.join(projectRoot, 'src/homepage/injected-sections.json'), 'utf8'));
  const outputs = [{ path: homepageFile, bytes: result }];
  for (const section of sectionManifest) {
    const source = path.resolve(projectRoot, section.source);
    const output = path.resolve(projectRoot, section.output);
    if (!source.startsWith(path.join(projectRoot, 'src', 'homepage') + path.sep) ||
        !output.startsWith(path.join(projectRoot, 'site', 'repeatless-import') + path.sep)) {
      throw new Error('Invalid injected-section path');
    }
    const markup = (await import(pathToFileURL(source).href)).default;
    if (typeof markup !== 'string') throw new Error(`Invalid markup fragment: ${section.source}`);
    outputs.push({ path: output, bytes: Buffer.from(markup, 'utf8') });
  }
  for (const asset of await assembleInteractiveAssets()) {
    outputs.push({ path: path.resolve(projectRoot, asset.output), bytes: asset.bytes });
  }
  if (process.argv.includes('--check')) {
    for (const output of outputs) {
      if (!(await readFile(output.path)).equals(output.bytes)) throw new Error(`${output.path} differs from its source. Run npm run build:home.`);
    }
    console.log('Homepage and interactive section markup match their source files.');
  } else {
    for (const output of outputs) {
      const current = await readFile(output.path).catch(error => {
        if (error.code === 'ENOENT') return null;
        throw error;
      });
      if (!current || !current.equals(output.bytes)) await writeFile(output.path, output.bytes);
      console.log(`Built ${path.relative(projectRoot, output.path)} (${output.bytes.length} bytes).`);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error); process.exitCode = 1; });
}
