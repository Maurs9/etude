import { describe, expect, it } from 'vitest';
import { escapeHtml, xmlEsc } from '../../src/domain/score-types.ts';

// The escapers that the shared one replaced, kept here as references.
const formerXmlEsc = (s) => String(s).replace(/[<>&"']/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[c]);
const formerHtmlEsc = (s) => String(s).replace(/[&<>"]/g, (c) => (c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : '&quot;'));

const samples = [
  '', 'plain', 'Für Elise', 'a & b', '<script>alert(1)</script>', 'say "hi"', "l'étude d'Ana", 'Akzent >',
  '&amp; already escaped', `mixed <'&">`, ' ·♯♭𝄫', 'C → G', "''", '&&&',
];

describe('escapeHtml', () => {
  it('escapes the five markup characters, the apostrophe as &apos;', () => {
    expect(escapeHtml(`<a href="x" title='y'>Tom & Jerry</a>`))
      .toBe('&lt;a href=&quot;x&quot; title=&apos;y&apos;&gt;Tom &amp; Jerry&lt;/a&gt;');
    expect(escapeHtml("l'arpège")).toBe('l&apos;arpège');
  });

  it('turns numbers and undefined into text like String()', () => {
    expect(escapeHtml(42)).toBe('42');
    expect(escapeHtml(-0.5)).toBe('-0.5');
    expect(escapeHtml(undefined)).toBe('undefined');
  });

  it('leaves xmlEsc byte-identical to its former definition', () => {
    for (const s of samples) expect(xmlEsc(s)).toBe(formerXmlEsc(s));
    for (let code = 0; code < 0x3000; code++) {
      const s = String.fromCharCode(code) + 'x' + String.fromCharCode(code);
      expect(xmlEsc(s)).toBe(formerXmlEsc(s));
    }
  });

  it('matches the former HTML-only escaper on every text without an apostrophe', () => {
    for (const s of samples.filter((text) => !text.includes("'"))) expect(escapeHtml(s)).toBe(formerHtmlEsc(s));
    for (let code = 0; code < 0x3000; code++) {
      if (code === 0x27) continue;
      const s = String.fromCharCode(code);
      expect(escapeHtml(s)).toBe(formerHtmlEsc(s));
    }
  });
});
