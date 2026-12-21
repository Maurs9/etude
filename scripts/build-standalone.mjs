import { mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { build, injectCsp, ROOT } from './build.mjs';

const testSurface = process.argv.includes('--test-surface');
const standalone = join(ROOT, 'dist', 'etude-standalone.html');
// Keep the deployed web graph split. Only the isolated file:// build inlines imports.
await build(undefined, { testSurface });
const singleDir = await mkdtemp(join(ROOT, 'dist', '.standalone-'));
try {
  await build(singleDir, { singleFile: true, testSurface });
  let html = await readFile(join(singleDir, 'etude.html'), 'utf8');
  const cssMatch = html.match(/<link rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/);
  const moduleMatch = html.match(/<script type="module"[^>]+src="([^"]+)"[^>]*><\/script>/);
  if (!cssMatch || !moduleMatch) throw new Error('Vite output is missing the stylesheet or app module');

  const css = await readFile(join(singleDir, cssMatch[1].replace(/^\.\//, '')), 'utf8');
  let app = await readFile(join(singleDir, moduleMatch[1].replace(/^\.\//, '')), 'utf8');
  const osmd = await readFile(join(singleDir, 'vendor', 'osmd-3.0.0.min.js'), 'utf8');
  const licenseFiles = (await readdir(join(singleDir, 'licenses'))).filter(f => f.endsWith('.txt')).sort();
  const fontLicenses = (await Promise.all(
    licenseFiles.map(async file => `<!-- ${file}\n${(await readFile(join(singleDir, 'licenses', file), 'utf8')).replaceAll('-->', '--\\>')}-->`),
  )).join('\n');
  let standaloneCss = css;
  const iconMatch = html.match(/<link rel="apple-touch-icon"[^>]+href="([^"]+)"[^>]*>/);
  if (iconMatch) {
    const iconPath = join(singleDir, iconMatch[1].replace(/^\.\//, ''));
    const icon = `data:image/png;base64,${(await readFile(iconPath)).toString('base64')}`;
    html = html.replace(iconMatch[0], iconMatch[0].replace(iconMatch[1], icon));
  }
  for (const file of await readdir(join(singleDir, 'assets'))) {
    if (!file.endsWith('.woff2')) continue;
    const data = `data:font/woff2;base64,${(await readFile(join(singleDir, 'assets', file))).toString('base64')}`;
    standaloneCss = standaloneCss.replaceAll(`url(./${file})`, `url(${data})`);
  }
  for (const file of await readdir(join(singleDir, 'assets'))) {
    if (!file.endsWith('.mp3')) continue;
    const data = `data:audio/mpeg;base64,${(await readFile(join(singleDir, 'assets', file))).toString('base64')}`;
    const escapedName = file.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const replaced = app.replace(new RegExp(`(['"\`])${escapedName}\\1`, 'g'), (_, quote) => `${quote}${data}${quote}`);
    if (replaced === app) throw new Error(`Standalone bundle did not reference piano sample ${file}`);
    app = replaced;
  }

  const safeOsmd = osmd.replace(/<\/script/gi, '<\\/script');
  const safeApp = app.replace(/<\/script/gi, '<\\/script');
  html = html
    .replace(cssMatch[0], () => `<style>${standaloneCss}</style>`)
    .replace(moduleMatch[0], () => `<script type="application/x-etude-osmd" id="etude-osmd-source">${safeOsmd}</script><script type="module">${safeApp}</script>`)
    .replace('</head>', () => `${fontLicenses}\n</head>`);
  html = injectCsp(html, { extraScripts: [safeOsmd], standalone: true });
  await writeFile(standalone, html);
  console.log(`Built ${standalone} (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MiB)`);
} finally {
  // This directory was created by this invocation, never a user-provided path.
  await rm(singleDir, { recursive: true, force: true });
}
