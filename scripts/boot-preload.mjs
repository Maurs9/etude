// The boot preload map: which built chunks the inline head script of etude.html may start downloading before the entry
// module has run (the saved language's interface strings and the opening route's feature module). Everything here is
// derived from the final Rolldown output; nothing lists a hashed file name by hand.
import { readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { runnerImport } from 'vite';

export const BOOT_PRELOAD_ID = 'etude-boot-preload';

const norm = (id) => (id ?? '').replaceAll('\\', '/');
const UI_CHUNK = /\/src\/locales\/ui-([A-Za-z]+(?:-[A-Za-z]+)?)\.ts$/;

/**
 * Build the map from chunk metadata.
 * - chunks: [{ fileName, isEntry, facadeModuleId, imports }] as Rolldown emits them (imports: static, by file name).
 * - featureModules: { view: absolute module id } for each lazily loaded feature.
 * - routes: { hash name: view } for every route the router accepts, already resolved to the view whose feature it opens.
 * Each list holds a chunk and its static imports that the entry graph does not already load, as ./-relative URLs.
 */
export function bootPreloadMap({ chunks, featureModules, routes }) {
  const byFile = new Map(chunks.map((chunk) => [chunk.fileName, chunk]));
  const byFacade = new Map(chunks.filter((chunk) => chunk.facadeModuleId).map((chunk) => [norm(chunk.facadeModuleId), chunk]));
  const walk = (file, seen) => {
    if (seen.has(file)) return;
    seen.add(file);
    for (const dep of byFile.get(file)?.imports ?? []) walk(dep, seen);
  };
  const entryGraph = new Set();
  for (const chunk of chunks) if (chunk.isEntry) walk(chunk.fileName, entryGraph);
  const closure = (chunk) => {
    const seen = new Set();
    walk(chunk.fileName, seen);
    return [...seen].filter((file) => !entryGraph.has(file) && file.endsWith('.js')).map((file) => `./${file}`);
  };

  let base = null;
  const languages = new Map();
  for (const chunk of chunks) {
    const match = UI_CHUNK.exec(norm(chunk.facadeModuleId));
    if (!match) continue;
    if (match[1] === 'base') base = chunk;
    else languages.set(match[1], chunk);
  }
  if (!languages.has('en')) throw new Error('Boot preload: the build has no ui-en chunk');
  if (!base) throw new Error('Boot preload: the build has no ui-base chunk');
  // src/locales/loader.ts: English loads only its own chunk; another language loads the English fallbacks (ui-base) too.
  const ui = {};
  for (const [language, chunk] of [...languages].sort(([a], [b]) => a.localeCompare(b)))
    ui[language] = language === 'en' ? closure(chunk) : [...new Set([...closure(base), ...closure(chunk)])];

  const featureFiles = {};
  for (const [view, moduleId] of Object.entries(featureModules)) {
    const chunk = byFacade.get(norm(moduleId));
    if (!chunk) throw new Error(`Boot preload: no chunk was emitted for the ${view} feature (${moduleId})`);
    featureFiles[view] = closure(chunk);
  }
  const views = {};
  for (const [route, view] of Object.entries(routes)) views[route] = featureFiles[view] ?? [];
  if (!views.today?.length) throw new Error('Boot preload: the Today route has no feature chunk');
  return { ui, views };
}

/** The lazily loaded features of views-runtime.ts: { view: import specifier } from its lazyFeatureLoaders table. */
export function parseFeatureModules(source) {
  const start = source.indexOf('const lazyFeatureLoaders');
  const end = start < 0 ? -1 : source.indexOf('\n};', start);
  if (end < 0) throw new Error('Boot preload: lazyFeatureLoaders was not found in views-runtime.ts');
  const block = source.slice(start, end);
  const entries = {};
  for (const match of block.matchAll(/^\s*([A-Za-z]\w*): async \(\) => \{\s*const \{[^}]*\} = await import\('([^']+)'\);/gm))
    entries[match[1]] = match[2];
  const imports = block.match(/\bimport\(/g)?.length ?? 0;
  if (!imports || imports !== Object.keys(entries).length)
    throw new Error(`Boot preload: read ${Object.keys(entries).length} of the ${imports} lazyFeatureLoaders entries; update parseFeatureModules`);
  return entries;
}

/** Read the router and the feature loader table from the source tree, as module ids Rolldown reports. */
export async function bootPreloadInputs(root) {
  const runtime = join(root, 'src', 'domain', 'views-runtime.ts');
  const specifiers = parseFeatureModules(await readFile(runtime, 'utf8'));
  const featureModules = Object.fromEntries(Object.entries(specifiers)
    .map(([view, specifier]) => [view, norm(resolve(dirname(runtime), specifier.replace(/\.js$/, '.ts')))]));
  // Vite's module runner reads the TypeScript router without Node's typeless-package warning.
  const { module: router } = await runnerImport(join(root, 'src', 'domain', 'router.ts'), { configFile: false, logLevel: 'silent' });
  const routes = Object.fromEntries(router.ROUTE_NAMES.map((route) => [route, router.featureView(route)]));
  return { featureModules, routes };
}

/** A build plugin that records every emitted chunk's metadata into `chunks`. */
export function collectChunks(chunks) {
  return {
    name: 'etude-boot-preload-chunks',
    generateBundle(_options, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type !== 'chunk') continue;
        chunks.push({ fileName: item.fileName, isEntry: item.isEntry, facadeModuleId: item.facadeModuleId ?? null, imports: [...item.imports] });
      }
    },
  };
}

/** Put the map into the built HTML as inert JSON, ahead of the inline head script that reads it. */
export function injectBootPreload(html, map) {
  const json = JSON.stringify(map).replaceAll('<', '\\u003c');
  const block = `<script type="application/json" id="${BOOT_PRELOAD_ID}">${json}</script>`;
  const replaced = html.replace(/(<meta\s+charset=["']utf-8["']\s*\/?>)/i, `$1\n${block}`);
  if (replaced === html) throw new Error('Could not inject the boot preload map: missing <meta charset="utf-8">');
  return replaced;
}
