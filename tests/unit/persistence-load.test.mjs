import { afterEach, describe, expect, it, vi } from 'vitest';
import { createPersistence } from '../../src/app/persistence.ts';

function memoryStorage(initial) {
  const m = new Map(Object.entries(initial));
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { m.set(k, String(v)); },
    removeItem: (k) => { m.delete(k); },
    key: (i) => [...m.keys()][i] ?? null,
    get length() { return m.size; },
  };
}

async function firstLoad(stored, language) {
  vi.stubGlobal('localStorage', memoryStorage(stored));
  vi.stubGlobal('navigator', { language });
  vi.stubGlobal('document', { getElementById: () => null });
  const deps = {
    data: { srs: {} }, lang: 'en', notation: 'letter', audioEngine: { tone: '', masterVolume: 1 }, todayN: () => 1,
    restoreTrainerData: (d) => d, isRuntimeLanguage: (v) => ['en', 'ro'].includes(v), midiController: {},
    localeLoadError() {}, strings: {},
  };
  await createPersistence(deps).loadAll();
  return deps;
}

afterEach(() => { vi.unstubAllGlobals(); });

describe('first load on a Romanian browser', () => {
  it('keeps the notation migrated from the old v2 settings', async () => {
    const deps = await firstLoad({ 'ptt-settings-v2': JSON.stringify({ noteSys: 'german', vol: 0.4 }) }, 'ro-RO');
    expect(deps.notation).toBe('german');
    expect(deps.lang).toBe('ro');
  });

  it('defaults to Do-Re-Mi when there is nothing to migrate', async () => {
    const deps = await firstLoad({}, 'ro-RO');
    expect(deps.notation).toBe('solfege');
  });
});
