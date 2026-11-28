import { describe, expect, it, vi } from 'vitest';
import { createInputBus } from '../../src/app/input-bus.ts';

function fakeDeps() {
  return {
    practice: null, scorePlayer: null, read: null,
    audioEngine: { silenceNote: vi.fn(), setBendFromValue: vi.fn(), setModulation: vi.fn() },
    liveVoices: new Map(), pianoBank: null, keyEl: new Map(), pointerKey: new Map(), typingDown: new Map(),
    cal: { on: false }, pedalDown: false,
    view0: () => 'today', kbPress: vi.fn(), audioNoteOn: vi.fn(), audioNoteOff: vi.fn(),
    ensureAudio: () => null, wakePing: vi.fn(), stopPreviews: vi.fn(), stopDrone: vi.fn(),
    panicLoadedFeatures: vi.fn(), overlaysOpen: () => false, calListening: () => false,
    calTap: vi.fn(), calStop: vi.fn(), calSay: vi.fn(),
  };
}

describe('input bus sustain pedal', () => {
  it('keeps a held hardware pedal down after live input is released', () => {
    const deps = fakeDeps();
    const bus = createInputBus(deps);
    deps.pedalDown = true;
    bus.handleNoteOn(60, 90, 'midi');
    bus.handleNoteOff(60, 'midi');
    expect(bus.sustained.has(60)).toBe(true);

    bus.releaseLiveInput();
    expect(deps.audioNoteOff).toHaveBeenCalledWith(60);
    expect(bus.sustained.size).toBe(0);
    // The physical pedal is still down: the next note must ring on, not be cut on key-up.
    expect(deps.pedalDown).toBe(true);
    deps.audioNoteOff.mockClear();
    bus.handleNoteOn(62, 90, 'midi');
    bus.handleNoteOff(62, 'midi');
    expect(deps.audioNoteOff).not.toHaveBeenCalled();
    expect(bus.sustained.has(62)).toBe(true);
  });
});
