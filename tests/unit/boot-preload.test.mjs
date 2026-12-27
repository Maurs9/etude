import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { BOOT_PRELOAD_ID, bootPreloadInputs, bootPreloadMap, injectBootPreload, parseFeatureModules } from '../../scripts/boot-preload.mjs';
import { injectCsp } from '../../scripts/build.mjs';

// A URL's pathname is not a file path on Windows (/C:/...); the module ids use forward slashes on every system.
const ROOT = fileURLToPath(new URL('../../', import.meta.url)).replaceAll('\\', '/').replace(/\/$/, '');
const chunk = (fileName, facadeModuleId, imports = [], isEntry = false) => ({ fileName, facadeModuleId, imports, isEntry });
const CHUNKS = [
  chunk('assets/etude-a.js', '/r/etude.html', ['assets/app-core-b.js', 'assets/runtime-c.js'], true),
  chunk('assets/app-core-b.js', null, ['assets/runtime-c.js']),
  chunk('assets/runtime-c.js', null),
  chunk('assets/ui-en-1.js', '/r/src/locales/ui-en.ts'),
  chunk('assets/ui-ro-2.js', '/r/src/locales/ui-ro.ts'),
  chunk('assets/ui-pt-BR-3.js', '/r/src/locales/ui-pt-BR.ts'),
  chunk('assets/ui-base-4.js', '/r/src/locales/ui-base.ts'),
  chunk('assets/today-5.js', '/r/src/features/today/index.ts', ['assets/app-core-b.js']),
  chunk('assets/practice-6.js', '/r/src/features/practice/index.ts', ['assets/drill-7.js', 'assets/app-core-b.js']),
  chunk('assets/drill-7.js', null, ['assets/technique-8.js', 'assets/runtime-c.js']),
  chunk('assets/technique-8.js', null),
  chunk('assets/voice-9.js', 'C:\\r\\src\\features\\voice\\index.ts'),
];
const FEATURES = { today: '/r/src/features/today/index.ts', practice: '/r/src/features/practice/index.ts', sing: 'C:/r/src/features/voice/index.ts' };
const ROUTES = { today: 'today', method: 'method', practice: 'practice', songs: 'practice', sing: 'sing', transcribe: 'sing' };

describe('boot preload map', () => {
  it('lists each language chunk, adding the English fallbacks for every other language', () => {
    const { ui } = bootPreloadMap({ chunks: CHUNKS, featureModules: FEATURES, routes: ROUTES });
    expect(ui).toEqual({
      en: ['./assets/ui-en-1.js'],
      'pt-BR': ['./assets/ui-base-4.js', './assets/ui-pt-BR-3.js'],
      ro: ['./assets/ui-base-4.js', './assets/ui-ro-2.js'],
    });
  });

  it('lists a route\'s feature chunk and its static imports that the entry graph does not load', () => {
    const { views } = bootPreloadMap({ chunks: CHUNKS, featureModules: FEATURES, routes: ROUTES });
    expect(views.today).toEqual(['./assets/today-5.js']);
    expect(views.practice).toEqual(['./assets/practice-6.js', './assets/drill-7.js', './assets/technique-8.js']);
    expect(views.songs).toEqual(views.practice);
    expect(views.transcribe).toEqual(['./assets/voice-9.js']);
    expect(views.method).toEqual([]);
  });

  it('refuses an output without the chunks boot needs', () => {
    expect(() => bootPreloadMap({ chunks: CHUNKS.filter(c => !c.fileName.includes('ui-base')), featureModules: FEATURES, routes: ROUTES })).toThrow(/ui-base/);
    expect(() => bootPreloadMap({ chunks: CHUNKS.filter(c => !c.fileName.includes('ui-en')), featureModules: FEATURES, routes: ROUTES })).toThrow(/ui-en/);
    expect(() => bootPreloadMap({ chunks: CHUNKS.filter(c => !c.fileName.includes('voice')), featureModules: FEATURES, routes: ROUTES })).toThrow(/sing feature/);
  });

  it('reads every lazy feature of the real views runtime and resolves every router route', async () => {
    const source = readFileSync(`${ROOT}/src/domain/views-runtime.ts`, 'utf8');
    const specifiers = parseFeatureModules(source);
    expect(Object.keys(specifiers).sort()).toEqual(['analysis', 'explore', 'learn', 'practice', 'progress', 'read', 'sing', 'today']);
    expect(specifiers.sing).toBe('../features/voice/index.js');
    expect(() => parseFeatureModules(source.replace("await import('../features/voice/index.js')", "await import(/* x */ '../features/voice/index.js')"))).toThrow(/lazyFeatureLoaders/);
    const { featureModules, routes } = await bootPreloadInputs(ROOT);
    expect(featureModules.analysis).toBe(`${ROOT}/src/features/score-player/index.ts`);
    expect(routes).toMatchObject({ today: 'today', practice: 'practice', songs: 'practice', accompany: 'practice', transcribe: 'sing', method: 'method', analysis: 'analysis' });
  });

  it('injects inert JSON that the CSP leaves out and that cannot close its script element', () => {
    const html = '<!doctype html><html><head><meta charset="utf-8" />\n<script>inline()</script></head></html>';
    const out = injectCsp(injectBootPreload(html, { ui: { en: ['./assets/</script>.js'] }, views: {} }));
    const block = new RegExp(`<script type="application/json" id="${BOOT_PRELOAD_ID}">([^<]*)</script>`).exec(out);
    expect(JSON.parse(block[1]).ui.en).toEqual(['./assets/</script>.js']);
    expect(out.match(/'sha256-/g)).toHaveLength(1);
    expect(() => injectBootPreload('<html></html>', {})).toThrow(/charset/);
  });
});
