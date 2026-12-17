import { describe, expect, it } from 'vitest';
import { LESSONS, LQZ } from '../../src/locales/content.ts';
import { STRINGS } from '../../src/locales/index.js';

const LANGS = ['en', 'ro', 'de', 'es', 'fr', 'it', 'pt-BR'];

describe('static locale modules', () => {
  // Another language starts without the English strings (src/locales/loader.ts): a key it lacks would show as the key.
  it.each(Object.keys(STRINGS).filter((language) => language !== 'en'))('keep every user-facing string key of English in %s', (language) => {
    expect(Object.keys(STRINGS[language]).sort()).toEqual(Object.keys(STRINGS.en).sort());
  });
  it('have no empty string in any language', () => {
    for (const [language, strings] of Object.entries(STRINGS))
      expect(Object.entries(strings).filter(([, value]) => typeof value !== 'string').map(([key]) => `${language}.${key}`)).toEqual([]);
  });
  it('keep matching section heading counts across all 7 languages in every lesson', () => {
    for (const lesson of LESSONS) {
      const counts = Object.fromEntries(LANGS.map((l) => [l, (lesson[l]?.b.match(/<h4>/g) ?? []).length]));
      for (const l of LANGS) expect(counts[l], `${lesson.id}.${l}`).toBe(counts.en);
    }
  });
  it('provide pedagogical why explanations for all 102 learn quizzes across all 7 languages', async () => {
    let totalQuestions = 0;
    for (const lesson of LESSONS) {
      const qs = LQZ[lesson.id] ?? [];
      totalQuestions += qs.length;
      qs.forEach((q, idx) => {
        const why = q.why;
        const enWhy = Array.isArray(why) ? why[0] : why;
        const roWhy = Array.isArray(why) ? why[1] : q.i18n?.ro?.why;
        expect(typeof enWhy === 'string' && enWhy.trim().length > 0, `${lesson.id}:${idx}.en`).toBe(true);
        expect(typeof roWhy === 'string' && roWhy.trim().length > 0, `${lesson.id}:${idx}.ro`).toBe(true);
        for (const l of ['es', 'fr', 'de', 'it', 'pt-BR']) {
          const locWhy = q.i18n?.[l]?.why;
          expect(typeof locWhy === 'string' && locWhy.trim().length > 0, `${lesson.id}:${idx}.${l}`).toBe(true);
        }
      });
    }
    expect(totalQuestions).toBe(102);

    for (const l of LANGS) {
      const { default: payload } = await import(`../../src/locales/learn-${l}.ts`);
      const payloadQs = Object.values(payload.LQZ).flat();
      expect(payloadQs, `learn-${l}.ts`).toHaveLength(102);
      payloadQs.forEach((q, idx) => {
        expect(typeof q.why === 'string' && q.why.trim().length > 0, `learn-${l}:${idx}`).toBe(true);
      });
    }
  });

  const quizzes = () => Object.values(LQZ).flat();
  const whyIn = (q, l) => l === 'en' ? (Array.isArray(q.why) ? q.why[0] : q.why) : l === 'ro' && Array.isArray(q.why) && !q.i18n?.ro?.why ? q.why[1] : q.i18n?.[l]?.why;

  it('name the Mixolydian rock progression ♭VII–IV–I in every language that cites it', () => {
    const q = quizzes().find((x) => whyIn(x, 'en')?.includes('♭VII–IV–I'));
    expect(q).toBeTruthy();
    for (const l of LANGS) {
      const why = whyIn(q, l);
      expect(why, l).not.toMatch(/(^|[^♭I])V–IV–I/);
    }
    expect(whyIn(q, 'ro')).toContain('♭VII–IV–I');
    expect(q.why[1]).toContain('♭VII–IV–I');
    expect(whyIn(q, 'de')).toContain('♭VII–IV–I');
  });

  it('say which degrees each pentatonic scale drops, in all 7 languages', () => {
    const lesson = LESSONS.find((x) => x.en.b.includes('Pentatonic scales drop'));
    expect(lesson).toBeTruthy();
    for (const l of LANGS) {
      const note = lesson[l].b.match(/<p class="learn-note">([^<]*)/)?.[1] ?? '';
      expect(note, l).toMatch(/\b4\b.{1,8}\b7\b/);
      expect(note, l).toMatch(/\b2\b.{1,8}\b6\b/);
    }
  });

  // A V → vi voicing (`vc:` midis, chords split by `|`): vi in C (A minor), with no parallel fifths or octaves.
  const expectVoiceLedDeceptive = (hear, label) => {
    const [a, b] = hear.replace(/^vc:/, '').split('|').map((chord) => chord.split('.').map(Number));
    expect(b, label).toEqual([45, 60, 64, 72]);
    expect([...new Set(b.map((m) => m % 12))].sort((x, y) => x - y), label).toEqual([0, 4, 9]); // A minor (vi in C)
    for (let i = 0; i < a.length; i++) {
      for (let j = i + 1; j < a.length; j++) {
        const before = (a[j] - a[i]) % 12, after = (b[j] - b[i]) % 12;
        const moved = a[i] !== b[i] && a[j] !== b[j];
        expect(moved && before === after && (before === 7 || before === 0), `${label}: voices ${i} and ${j}`).toBe(false);
      }
    }
  };

  it('voice-lead the deceptive cadence of the cadence quiz without parallel fifths or octaves', () => {
    const q = quizzes().find((x) => Array.isArray(x.o?.[0]) && x.o[0][0] === 'Deceptive (V → vi)' && x.hear);
    expect(q).toBeTruthy();
    expectVoiceLedDeceptive(q.hear, 'quiz');
  });

  it('voice-lead the "Deceptive: V → vi" demo button of the cadence lesson in all 7 languages', () => {
    const lesson = LESSONS.find((x) => x.en.b.includes('Deceptive: V → vi</button>'));
    expect(lesson).toBeTruthy();
    for (const l of LANGS) {
      // The demo after the plagal one (IV → I) in the same row: the deceptive cadence in every translation.
      const demos = [...lesson[l].b.matchAll(/data-demo="(vc:[^"]+)"/g)].map((m) => m[1]);
      const plagal = demos.indexOf('vc:41.65.69.72|48.64.67.72');
      expect(plagal, l).toBeGreaterThan(-1);
      const deceptive = demos[plagal + 1];
      expect(deceptive, l).toMatch(/^vc:43\.62\.67\.71\|/);
      expectVoiceLedDeceptive(deceptive, l);
    }
    for (const x of LESSONS) for (const l of LANGS)
      expect(x[l]?.b ?? '', `${x.id}.${l}`).not.toContain('data-demo="vc:43.62.67.71|45.64.69.72"');
  });

  it('keep coaching tips formatted by tf() free of raw HTML tags and %s placeholders across all 7 languages', () => {
    const coachPrefixes = ['cn_', 'pn_', 'rc_', 'rn_'];
    for (const l of LANGS) {
      for (const [key, value] of Object.entries(STRINGS[l])) {
        if (!coachPrefixes.some((p) => key.startsWith(p))) continue;
        expect(value, `${l}.${key} should not contain HTML tags`).not.toMatch(/<[a-z/][^>]*>/i);
        expect(value, `${l}.${key} should use %a/%b/%c instead of %s`).not.toContain('%s');
      }
      for (const key of ['cn_neap', 'cn_mix', 'cn_cad_cad64']) {
        expect(STRINGS[l][key], `${l}.${key}`).toContain('%a');
      }
    }
  });
});
