import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

// A :has() on html or body is checked again on every change in the document, so one status text restyled a whole engraved
// score while it played (docs/performance/score-playback-restyle.md). Use a class or data attribute set by the code.
it('keeps :has() off html and body in every stylesheet', () => {
  const dir = new URL('../../src/styles/', import.meta.url), found = [];
  for (const file of readdirSync(dir).filter((name) => name.endsWith('.css'))) {
    const css = readFileSync(new URL(file, dir), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [selector] of css.matchAll(/(?:^|[\s,{}>~+])(?:html|body|:root)[^\s,{}>~+(]*(?:\([^()]*\)[^\s,{}>~+(]*)*:has\(/g)) found.push(`${file}: ${selector.trim()}`);
  }
  expect(found).toEqual([]);
});
