import { hintSvg } from './hint-diagram-svg.js';
import { control, element } from './practice-hint-dom.js';
import {
  progressionHintResolution, progressionHintSteps, progressionHintVoicings,
  type PracticeHintDiagram, type PracticeHintStep, type ProgressionHint,
} from './practice-hints.js';
import { paintStudyKeys, progressionStudyStaffs, showStudyKeyboard } from './practice-study-diagrams.js';
import type { TechniqueHand } from './technique.js';

export interface StudyHintOptions {
  readonly text: (key: string, ...args: string[]) => string;
  readonly spell: (letter: number, accidental: number) => string;
  readonly play: (id: string, steps: readonly PracticeHintStep[], keys: boolean, diagram?: PracticeHintDiagram, controlId?: string) => void;
  readonly stop: () => void;
  readonly disabled: boolean;
  readonly audioOnly: boolean;
}

export interface StudyHintState {
  readonly open: Record<'prog' | 'technique', string | null>;
  readonly family: Record<'chord' | 'scale' | 'prog' | 'melody', string>;
  chordShowAll: boolean;
  readonly chords: Map<string, number>;
  readonly inversions: Map<string, number>;
  readonly scaleHands: Map<string, TechniqueHand>;
  hand: TechniqueHand;
}

export function renderProgressionStudy(
  hint: ProgressionHint, tonic: number, title: string, names: readonly string[], options: StudyHintOptions, state: StudyHintState,
): HTMLElement {
  const { text, spell, play, audioOnly, disabled } = options;
  const id = `prog:${hint.name}`;
  const voicings = progressionHintVoicings(hint, tonic);
  const resolution = progressionHintResolution(hint, tonic);
  const bass = voicings.map(({ bass }) => spell(bass.li, bass.acc));
  const label = (i: number) => text('pr_hints_prog_chord_bass', `${voicings[i].roman} ${names[i]}`, bass[i]);
  const rows = progressionStudyStaffs(voicings, voicings.map((_, i) => label(i)));
  const section = element('div', 'pr-study-layout');
  const staffGroup = element('div', 'pr-study-staves');
  staffGroup.append(...rows);
  const chords = element('div', 'pr-study-chords');
  const keyboard = hintSvg('pr-chord-keyboard pr-study-keyboard', '0 0 1 1');
  const keyboardTitle = element('p', 'pr-hint-detail pr-study-keyboard-title');
  const columns = [...staffGroup.querySelectorAll('[data-study-chord]')];

  const selection = voicings.map(({ roman }, index) => control(
    `${id}:chord:${index}`, `${roman} ${names[index]}`, text('pr_hints_prog_bar', String(index + 1), title), disabled, () => {
      state.chords.set(hint.name, index);
      diagram.paint();
      play(`${id}:chord:${index}`, progressionHintSteps(hint, tonic, index), !audioOnly, diagram);
    }));
  chords.append(...selection);
  const actions = element('div', 'pr-hint-actions');
  const listen = (part: 'full' | 'bass' | 'resolution', key: string, dock: boolean, controlId: string) =>
    control(`${id}:study:${controlId}`, text(key), title, disabled,
      () => play(`${id}:${part}`, progressionHintSteps(hint, tonic, part), dock, diagram, `${id}:study:${controlId}`));
  actions.append(listen('full', 'pr_hints_prog_hear', !audioOnly, 'hear'), listen('bass', 'pr_hints_prog_hear_bass', !audioOnly, 'bass'));
  if (audioOnly) actions.append(listen('full', 'pr_hints_show_keys', true, 'keys'));
  const resolutionText = element('p', 'pr-hint-detail pr-study-resolution');
  if (resolution.length) {
    actions.append(listen('resolution', 'pr_hints_prog_hear_resolution', !audioOnly, 'resolution'));
    const [from, to] = resolution;
    resolutionText.textContent = from.map((note, i) => `${spell(note.li, note.acc)} → ${spell(to[i].li, to[i].acc)}`).join(' · ');
  }

  let last: string | undefined;
  const diagram: PracticeHintDiagram = {
    followWithoutDock: true,
    paint(diagramKey, sounding = []) {
      const key = diagramKey ?? String(state.chords.get(hint.name) ?? 0);
      if (last !== key) {
        const chordIndex = Number(key);
        const chord = voicings[chordIndex];
        const notes = chord
          ? [{ ...chord.bass, tonic: true }, ...chord.upper.map(tone => ({ ...tone, tonic: tone.degree === 1 }))]
          : resolution[Number(key.split(':')[1])].map(note => ({ ...note, tonic: false }));
        const description = chord ? label(chordIndex) : resolutionText.textContent;
        keyboardTitle.textContent = description;
        keyboard.dataset.chordRoot = String((((chord ? chord.bass.midi : tonic) % 12) + 12) % 12);
        showStudyKeyboard(keyboard, notes, text('pr_hints_chord_keyboard', description, notes.map(note => spell(note.li, note.acc) + note.oct).join(' · ')));
        for (const [i, button] of selection.entries()) button.setAttribute('aria-pressed', String(i === chordIndex));
        resolutionText.classList.toggle('pr-study-playing', !chord);
        last = key;
      }
      const active = new Set(sounding.map(note => note.midi));
      for (const column of columns) {
        const selected = column.getAttribute('data-study-chord') === key;
        column.classList.toggle('pr-study-selected', selected);
        column.querySelectorAll('.pr-study-note').forEach(note =>
          note.classList.toggle('pr-study-playing', selected && active.has(Number(note.getAttribute('data-midi')))));
      }
      paintStudyKeys(keyboard, diagramKey === undefined ? [] : sounding);
    },
  };
  diagram.paint();
  const visual = element('div', 'pr-study-visuals');
  const keys = element('div', 'pr-study-keyboard-wrap');
  keys.append(keyboardTitle, keyboard);
  visual.append(staffGroup, keys);
  section.append(actions, chords, visual);
  if (resolution.length) section.append(resolutionText);
  return section;
}
