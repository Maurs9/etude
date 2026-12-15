import { describe, expect, it } from 'vitest';
import { createShellHelpers } from '../../src/app/shell-helpers.ts';

const LOCALE_TAGS = { en: 'en-US', ro: 'ro-RO', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', it: 'it-IT', 'pt-BR': 'pt-BR' };
// The helpers are made with the shell's services; number formatting reads the language and the tags only.
const shell = (lang) => ({ lang, LOCALE_TAGS, coaching: { register() {}, refresh() {} } });

describe('anNum', () => {
  // The formatter is kept between calls; what it prints must be what toLocaleString printed for each call.
  it('prints every number as the language writes it, at the asked precision', () => {
    const deps = shell('en');
    const { anNum } = createShellHelpers(deps);
    const written = (x, d, minDigits = 0) => (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toLocaleString(LOCALE_TAGS[deps.lang] || deps.lang, { minimumFractionDigits: minDigits });
    for (const lang of [...Object.keys(LOCALE_TAGS), 'nl']) {
      deps.lang = lang;
      for (const x of [0, 1, -1, 0.5, 2.25, 12.345, 99.995, 1234.5678, 1e6 + 0.04, -0.004, 72, 119.6])
        for (const [d, minDigits] of [[0, 0], [1, 0], [2, 0], [1, 1], [2, 2], [0, 1], [3, 0]])
          expect(anNum(x, d, minDigits), `${lang} ${x} ${d} ${minDigits}`).toBe(written(x, d, minDigits));
    }
  });

  it('follows the language when it changes and keeps trailing digits only when asked', () => {
    const deps = shell('en');
    const { anNum } = createShellHelpers(deps);
    expect(anNum(1234.5, 1)).toBe('1,234.5');
    expect(anNum(2, 1)).toBe('2');
    expect(anNum(2, 1, 1)).toBe('2.0');
    deps.lang = 'de';
    expect(anNum(1234.5, 1)).toBe('1.234,5');
    expect(anNum(2, 1, 1)).toBe('2,0');
    deps.lang = 'en';
    expect(anNum(1234.5, 1)).toBe('1,234.5');
  });
});
