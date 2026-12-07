import type { SeedCard, SeedDeck } from '../domain/types.js';
import { FRENCH_CORE_WORDS } from './frenchCoreWords.js';

export const FRENCH_CORE_DECK_ID = 'french-core-625';

const GENDER = { m: { article: 'un', label: 'masculine' }, f: { article: 'une', label: 'feminine' } } as const;

/** Turns one `french|english|ipa|tag` line into a card. Seed cards have no picture; the English cue is the prompt. */
export function parseCoreWordLine(line: string): SeedCard {
  const [french, english, ipa, tag, cue] = line.split('|') as [string, string, string, string, string | undefined];
  const gender = tag === 'm' || tag === 'f' ? GENDER[tag] : null;
  return {
    key: `${FRENCH_CORE_DECK_ID}:${french}`,
    card: {
      frenchText: french,
      englishTranslation: english,
      photoUrl: '',
      description: cue ?? english,
      phoneticSpelling: `/${ipa}/`,
      backText: gender ? `${gender.article} ${french} · ${gender.label}` : null,
    },
  };
}

export const frenchCoreDeck: SeedDeck = {
  id: FRENCH_CORE_DECK_ID,
  name: 'Core French words',
  description:
    'Common, mostly picturable words to start with: animals, food, the body, the home, places, verbs and more. Each card shows the English meaning, and you can add a picture to any word later.',
  language: 'French',
  cards: FRENCH_CORE_WORDS.split('\n').filter((l) => l.trim() !== '').map(parseCoreWordLine),
};
