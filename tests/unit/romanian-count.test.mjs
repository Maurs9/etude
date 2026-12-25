import { describe, expect, it } from 'vitest';
import { romanianDe } from '../../src/locales/romanian-count.ts';
import { installLibraryCopy, libraryText } from '../../src/locales/library-runtime.ts';
import { libraryTranslations } from '../../src/locales/score-library.ts';
import payload from '../../src/locales/ui-ro.ts';

describe('Romanian counts', () => {
  it('puts "de" after 20 and up, and not after 1 to 19 of any hundred', () => {
    const with_ = [20, 21, 25, 99, 100, 120, 200, 1000, '1.234'], without = [0, 1, 2, 19, 101, 119, 1005, '1.019'];
    for (const n of with_) expect(romanianDe(`${n}[de] note`)).toBe(`${n} de note`);
    for (const n of without) expect(romanianDe(`${n}[de] note`)).toBe(`${n} note`);
    expect(romanianDe('Piesă · %s note')).toBe('Piesă · %s note');
  });
  it('never leaves the mark in a library message', () => {
    installLibraryCopy({ ro: libraryTranslations.ro });
    expect(libraryText('ro', 'deleted_many', { count: 5 })).toBe('Au fost șterse 5 partituri din bibliotecă.');
    expect(libraryText('ro', 'deleted_many', { count: 25 })).toBe('Au fost șterse 25 de partituri din bibliotecă.');
  });
  it('marks only a place right after a number', () => {
    const marked = JSON.stringify(payload).match(/.{0,2}\[de\]./g) ?? [];
    expect(marked.length).toBeGreaterThan(30);
    for (const place of marked) expect(place).toMatch(/^(%[abcs]|\}|t})\[de\] $/);
  });
});
