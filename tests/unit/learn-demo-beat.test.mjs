import { afterEach, describe, expect, it, vi } from 'vitest';
import { createLearnStavesAndDemos } from '../../src/features/learn/learn-staves-and-demos.ts';

function makeDemos() {
  const click = vi.fn();
  const learnHalt = vi.fn();
  const host = {
    i18n: { t: (k) => k },
    audio: {
      ensure: vi.fn(),
      preparePiano: async () => true,
      previewNote: vi.fn(),
    },
    metro: { click },
    nav: { activeView: () => 'learn' },
  };
  const demos = createLearnStavesAndDemos({
    host,
    getStaves: () => ({}),
    lt: (a) => (Array.isArray(a) ? a[0] : a),
    getGen: () => 1,
    learnHalt,
    learnTimer: vi.fn(),
    learnLight: vi.fn(),
    lSeqLight: vi.fn(),
    learnSay: vi.fn(),
    learnCtxTime: () => 0,
  });
  const dots = { className: '', innerHTML: '', children: [], classList: { contains: () => false }, setAttribute: vi.fn() };
  const row = { nextElementSibling: null, after: vi.fn(), classList: { contains: () => false } };
  const btn = { closest: () => row };
  vi.stubGlobal('document', { createElement: () => dots });
  return { demos, click, learnHalt, btn };
}

describe('lesson beat demos', () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each(['4', '3', '68', '3t'])('schedules cancellable clicks for beat:%s so a later demo can silence them', async (kind) => {
    const { demos, click, learnHalt, btn } = makeDemos();
    await demos.runDemo('beat:' + kind, btn);
    expect(learnHalt).toHaveBeenCalledTimes(1);
    expect(click).toHaveBeenCalled();
    for (const call of click.mock.calls) expect(call[2]).toBe(true);
  });
});
