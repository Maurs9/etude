// Builds the Vite site that GitHub Pages publishes at https://maurs9.github.io/etude/ (see .github/workflows/test.yml).
// Vite follows the module graph and emits hashed assets; the generated worker is written after the final output exists.
import { createHash } from 'node:crypto';
import { realpathSync } from 'node:fs';
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as viteBuild } from 'vite';
import { bootPreloadInputs, bootPreloadMap, collectChunks, injectBootPreload } from './boot-preload.mjs';
import { generateWorker, publishedManifest } from './generate-sw.mjs';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const OUT_DIR = join(ROOT, 'dist', 'etude');

// /etude/ itself: forward to the app, keeping any query and hash; without JavaScript, the refresh or the link does it.
export const INDEX_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Étude</title>
<link rel="canonical" href="etude.html">
<script>location.replace('etude.html' + location.search + location.hash);</script>
<noscript><meta http-equiv="refresh" content="0; url=etude.html"></noscript>
</head>
<body>
<p><a href="etude.html">Étude</a></p>
</body>
</html>
`;

const EXECUTABLE_SCRIPT_TYPES = new Set(['', 'text/javascript', 'application/javascript', 'module']);

/** Inject a Content-Security-Policy meta tag covering the HTML's inline scripts and optional dynamic script bodies. */
export function injectCsp(html, { extraScripts = [], standalone = false } = {}) {
  const hashes = new Set();
  const addHash = (body) => {
    const normalized = body.replaceAll('\r\n', '\n');
    hashes.add(`'sha256-${createHash('sha256').update(normalized, 'utf8').digest('base64')}'`);
  };
  const scriptPattern = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  for (const match of html.matchAll(scriptPattern)) {
    const attrs = match[1] ?? '';
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const typeMatch = /\btype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.exec(attrs);
    const type = (typeMatch?.[1] ?? typeMatch?.[2] ?? typeMatch?.[3] ?? '').trim().toLowerCase();
    if (!EXECUTABLE_SCRIPT_TYPES.has(type)) continue;
    addHash(match[2] ?? '');
  }
  for (const body of extraScripts) addHash(body);
  const scriptSources = ["'self'", ...hashes].join(' ');
  const connectSources = standalone ? "'self' data: blob:" : "'self'";
  const csp = [
    "default-src 'self'",
    `script-src ${scriptSources}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "media-src 'self' blob: data:",
    `connect-src ${connectSources}`,
    "worker-src 'self'",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
  ].join('; ');
  const meta = `<meta http-equiv="Content-Security-Policy" content="${csp}" />`;
  const replaced = html.replace(/(<meta\s+charset=["']utf-8["']\s*\/?>)/i, `$1\n${meta}`);
  if (replaced === html) throw new Error('Could not inject CSP meta tag: missing <meta charset="utf-8">');
  return replaced;
}

/** One identifier for a published build, from the bytes of every file in it: any change to any file gives another one. */
export function buildIdentifier(manifest) {
  const hash = createHash('sha256');
  for (const { url, hash: fileHash } of [...manifest].sort((a, b) => (a.url < b.url ? -1 : a.url > b.url ? 1 : 0))) hash.update(`${url}:${fileHash}\n`);
  return hash.digest('hex').slice(0, 16);
}

/** Write the build identifier into the page. Engravings saved on the device are used only by the build that drew them. */
export function injectBuildId(html, id) {
  if (!/^[0-9a-f]{16}$/.test(id)) throw new Error('Could not inject the build identifier: it is not 16 hex digits');
  const replaced = html.replace(/(<meta\s+charset=["']utf-8["']\s*\/?>)/i, `$1\n<meta name="etude-build" content="${id}" />`);
  if (replaced === html) throw new Error('Could not inject the build identifier: missing <meta charset="utf-8">');
  return replaced;
}

// The build empties only its own dist/etude/. Any other folder must be new or empty, so a mistyped path (the repo, a
// home folder, or the repo under another letter case on macOS) is refused instead of deleted.
async function prepareOutDir(outDir) {
  if (outDir === OUT_DIR) return rm(outDir, { recursive: true, force: true });
  const entries = await readdir(outDir).catch(err => { if (err.code === 'ENOENT') return []; throw err; });
  if (entries.length) throw new Error(`Refusing to build into ${outDir}: it isn't empty, and only dist/etude/ is emptied before a build.`);
}

export async function build(outDir = OUT_DIR, { input = join(ROOT, 'etude.html'), singleFile = false, testSurface = false } = {}) {
  outDir = resolve(outDir);
  await prepareOutDir(outDir);
  const splitApp = !singleFile && resolve(input) === resolve(join(ROOT, 'etude.html'));
  const chunks = [];
  const chunkOutput = singleFile
    ? { output: { codeSplitting: false } }
    : splitApp
      ? {
          output: {
            manualChunks(id) {
              const norm = id.replaceAll('\\', '/');
              if (norm.includes('/src/features/')) return undefined;
              if (/\/src\/domain\/score-(import|svg-post|midi|feature|harmony|markings|svg-markings|xml-markings|symbols|repeats|expression|cursor|gestures)\.ts$/.test(norm)) return 'score-tools';
              if (/\/src\/(domain\/score-difficulty(?:-calibration|-import)?|sight-reading\/scored-exercise)\.ts$/.test(norm)) return undefined;
              if (norm.includes('/src/domain/score-library-ui')) return undefined;
              // The shell keeps only the attempt ledger (backups, restore, reset); the rest of sight-reading and the
              // technique drill follow the lazy Read and Practice features that import them.
              if (norm.endsWith('/src/sight-reading/ledger.ts')) return 'app-core';
              if (norm.includes('/src/sight-reading/') || norm.includes('/src/domain/technique')) return undefined;
              if (norm.includes('/src/domain/score-') || norm.includes('/src/domain/repertoire-data') || norm.includes('/src/domain/grand-staff') || norm.includes('/src/domain/notation') || norm.includes('/src/domain/melody') || norm.includes('/src/domain/theory')) return 'music-domain';
              if (norm.includes('/src/core/') || norm.includes('/src/infra/') || norm.includes('/src/domain/audio') || norm.includes('/src/domain/feedback') || norm.includes('/src/domain/midi-timing') || norm.includes('/src/domain/midi-calibration') || norm.includes('/src/domain/ble-midi') || norm.includes('/src/domain/progressive') || norm.includes('/src/domain/storage') || norm.includes('/src/domain/data-safety') || norm.includes('/src/domain/dom') || norm.includes('/src/domain/router') || norm.includes('/src/locales/catalog') || norm.includes('/src/locales/library-runtime') || norm.includes('/src/locales/loader')) return 'app-core';
            },
          },
        }
      : {};
  await viteBuild({
    configFile: join(ROOT, 'vite.config.mjs'),
    root: dirname(input),
    define: { __ETUDE_TEST_SURFACE__: JSON.stringify(testSurface) },
    plugins: splitApp ? [collectChunks(chunks)] : [],
    build: {
      outDir,
      emptyOutDir: false,
      rolldownOptions: { input, ...chunkOutput },
    },
  });
  if (splitApp) {
    // The head script starts the saved language's strings and the opening route's feature while the entry loads. The map
    // goes in before injectCsp hashes the inline scripts and before the worker hashes the published files.
    const builtHtmlPath = join(outDir, 'etude.html');
    const preload = bootPreloadMap({ chunks, ...await bootPreloadInputs(ROOT) });
    // The identifier covers every emitted file, the page included, as Vite wrote them: before anything is added here.
    const buildId = buildIdentifier(await publishedManifest(outDir));
    await writeFile(builtHtmlPath, injectCsp(injectBuildId(injectBootPreload(await readFile(builtHtmlPath, 'utf8'), preload), buildId)));
  }
  await writeFile(join(outDir, 'index.html'), INDEX_HTML);
  await generateWorker(outDir, join(outDir, 'sw.js'));
  return outDir;
}

// Run as a script, also through a symlinked path (on macOS, /tmp is one).
const invokedDirectly = () => { try { return realpathSync(process.argv[1]) === fileURLToPath(import.meta.url); } catch { return false; } };
if (invokedDirectly()) {
  try {
    const outDir = await build(process.argv[2] || OUT_DIR);
    const shown = relative(process.cwd(), outDir);
    console.log(`Built ${shown.startsWith('..') ? outDir : shown || '.'}`);
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  }
}
