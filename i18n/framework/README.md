# Translation inventory and release checks

The inventory and validator check the structure of locale payloads. Run them with a recent Node.js 22 release and Python 3.

## Canonical locale payload contract

From the repository root, generate the English reference for the source revision being translated.

```sh
python3 i18n/framework/validator.py --inventory > english-reference.json
python3 i18n/framework/validator.py --audit
python3 i18n/framework/validator.py path/to/fr.json
python3 -m unittest discover -s i18n/framework -p 'test_*.py' -v
```

Each locale payload is a UTF-8 JSON **object with exactly the same shape and keys** as the reference, with these top-level fields:

* `strings`: dictionary keys to translated strings from the authoritative English UI dictionary `STRINGS.en`.
* `lessons`: lesson ID to `{ "t": title, "b": HTML }`; all 22 current lessons. Preserve exact tag nesting and every functional attribute, including `data-demo`, `data-staff`, `data-widget`, `data-go`, `data-cat`, `href`, and classes. Human-readable text, and the values of `title`, `aria-label`, `alt`, and `placeholder`, may be translated.
* `units`: unit ID to its title.
* `glossary`: source zero-based index (as a string) to `{ "term": ..., "definition": ... }`; rebuild whenever source ordering changes.
* `quizzes`: lesson ID to an array in source order; each entry has `q`, and where present `o` (array in source order) and `why`. Only text is represented; quiz pitch/answer logic stays in the app and must not be altered. Answer order is significant.
* `summaries`: lesson ID to rows of `[label, value]` in source order. An empty source label may remain empty.
* `music`: `intervals` by semitone string, `scales` by original scale name, `chords` and `feels` by chord symbol, `categories` by category ID, `inversions` by zero-based index string, and `songs` by semitone then `asc`/`desc` arrays in source order. These are display texts only; never alter internal pitch, symbol, key, or playback identities.

Names and array lengths are exact, and unknown, missing, duplicate JSON keys, non-string values, blank nonempty-source values, mismatched `%s`, `%a`, `%b` counts, and altered HTML structure or functional attributes are errors. The validator exits 0 on success, 1 for mismatches, and 2 on parse/extraction failure. Unlike a fallback-based lookup, a missing value cannot pass. Identical English and target text can be legitimate (e.g. proper names and symbols), so this tool does **not** assert that a present string was actually translated or is linguistically/musically correct. Native-language review remains necessary.

This is a **proposed interchange/test contract**, not the existing runtime schema. In-progress files under `i18n/<locale>` use different schemas and may include metadata, so they need explicit, lossless conversion into this shape before validation. Do not count copied English source text as completed translation. `pt-BR` is the exact Brazilian Portuguese locale identifier. The app integrator must explicitly wire the validated sections to the existing renderers; neither this contract nor these tools makes that happen. Regenerate the reference for every source change; glossary and quiz indices are positional and must not be reused blindly after reordering.

## Browser integration checks

The main Playwright suite covers the installed locale payloads. Run `npm test -- tests/e2e/locale-loading.spec.mjs tests/e2e/standalone.spec.mjs` to check locale loading in the built site and language switching in the standalone file. The framework's original `runtime.spec.cjs` targets the historical inline HTML build.

## Inventory boundaries

The extractor loads the UI and Learn aggregates from `src/locales/` and the English music labels from the theory, repertoire, and trainer modules. The contract covers the seven music-label maps listed above and the Learn quiz fields `q`, `o`, and `why`. Score Library copy, progression labels, standalone English strings, piece titles, accompaniment patterns, and dynamic expressions fall outside this contract.

`--audit` scans the HTML shell and the JavaScript and TypeScript application sources for literal `t()`, `tl()`, and `data-i18n*` references to the main UI dictionary. It skips locale data and the Score Library feature, which has its own dictionary. Pass `--html path/to/shell.html` to scan different markup alongside the checkout's application sources. The lexical scanner can produce false positives and miss references. Review dynamic calls and other localization paths separately.
