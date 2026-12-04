import type { LibraryMetadata } from './score-library-types.js';

export function isScoreTitlePlaceholder(value: string): boolean {
  return /^untitled\s+score$/i.test(value.trim());
}

export function isScoreComposerPlaceholder(value: string): boolean {
  return /^composer\s*\/\s*arranger$/i.test(value.trim());
}

export function recoverMusicXmlMetadata(saved: LibraryMetadata, parsed: LibraryMetadata): LibraryMetadata {
  return {
    title: isScoreTitlePlaceholder(saved.title) ? parsed.title : saved.title,
    composer: isScoreComposerPlaceholder(saved.composer) ? parsed.composer : saved.composer,
  };
}
