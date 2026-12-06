import { afterEach, describe, expect, it, vi } from 'vitest';
import { starLabel, starNumber } from '../../src/features/score-library/library-dialogs.ts';

describe('library star numbers', () => {
  afterEach(() => vi.restoreAllMocks());

  it('formats one decimal in each language, as toLocaleString does', () => {
    for (const locale of ['en', 'ro', 'de', 'es', 'fr', 'it', 'pt-BR']) {
      for (const stars of [0, 1, 2.25, 3.5, 4.04, 5]) {
        expect(starNumber(locale, stars)).toBe(stars.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
      }
    }
    expect(starNumber('en', 3.5)).toBe('3.5');
    expect(starNumber('de', 3.5)).toBe('3,5');
    expect(starLabel('ro', 2)).toBe('2,0★');
  });

  it('builds one formatter per language, not one per number', () => {
    const NumberFormat = Intl.NumberFormat;
    const made = vi.spyOn(Intl, 'NumberFormat').mockImplementation(function NumberFormatSpy(...args) { return new NumberFormat(...args); });
    const locale = 'en-GB';
    const texts = [1, 1.5, 2, 2.5, 3].map((stars) => starNumber(locale, stars));
    expect(texts).toEqual(['1.0', '1.5', '2.0', '2.5', '3.0']);
    expect(made).toHaveBeenCalledTimes(1);
  });
});
