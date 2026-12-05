'use strict';
const { existsSync } = require('node:fs');
const { registerHooks } = require('node:module');
const { pathToFileURL } = require('node:url');

// Resolve the application's .js import specifiers to TypeScript sources in Node.
const source = new URL('../../src/', pathToFileURL(__filename));
registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL?.startsWith(source.href) && specifier.startsWith('.') && specifier.endsWith('.js')) {
      const typed = new URL(specifier.slice(0, -3) + '.ts', context.parentURL);
      if (existsSync(typed)) return next(typed.href, context);
    }
    return next(specifier, context);
  },
});

const { STRINGS } = require('../../src/locales/index.js');
const { GLOSS, LEARN_UNITS, LESSONS, LQZ, LSUM, LSUM_I18N } = require('../../src/locales/content.ts');
const { CHORD_FEEL, COMPOUND, INV_NAMES, SONGS } = require('../../src/domain/repertoire-data.ts');
const { CHORD_TEMPLATES, SCALE_DEFINITIONS } = require('../../src/domain/theory.ts');
const { CATS } = require('../../src/core/trainer-items.ts');

const english = value => Array.isArray(value) ? value[0] : value;
const quizzes = Object.fromEntries(Object.entries(LQZ).map(([id, questions]) => [id, questions.map(question => {
  const copy = question.i18n?.en;
  return {
    q: copy?.q || english(question.q),
    ...(question.o ? { o: question.o.map((value, i) => copy?.o?.[i] || english(value)) } : {}),
    ...(question.why ? { why: copy?.why || english(question.why) } : {}),
  };
})]));
const summaries = Object.fromEntries(Object.entries(LSUM).map(([id, rows]) =>
  [id, rows.map((row, i) => LSUM_I18N.en?.[id]?.[i] || row.map(english))]));

process.stdout.write(JSON.stringify({
  strings: STRINGS.en,
  lessons: Object.fromEntries(LESSONS.map(({ id, en }) => [id, en])),
  units: Object.fromEntries(LEARN_UNITS.map(({ id, en }) => [id, en])),
  glossary: Object.fromEntries(GLOSS.map(({ en: [term, definition] }, i) => [String(i), { term, definition }])),
  quizzes,
  summaries,
  music: {
    intervals: COMPOUND,
    scales: Object.fromEntries(Object.keys(SCALE_DEFINITIONS).map(name => [name, name])),
    chords: Object.fromEntries(CHORD_TEMPLATES.map(({ symbol, name }) => [symbol, name])),
    categories: Object.fromEntries(Object.entries(CATS).map(([id, { label }]) => [id, label])),
    inversions: Object.fromEntries(INV_NAMES.entries()),
    feels: CHORD_FEEL,
    songs: SONGS,
  },
}));
