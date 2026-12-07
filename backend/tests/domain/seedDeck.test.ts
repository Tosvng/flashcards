import { describe, expect, it } from 'vitest';
import { frenchCoreDeck, parseCoreWordLine } from '../../src/data/frenchCoreDeck.js';
import { FRENCH_CORE_WORDS } from '../../src/data/frenchCoreWords.js';

describe('Core French deck', () => {
  it('has 625 unique words', () => {
    expect(frenchCoreDeck.cards).toHaveLength(625);
    expect(new Set(frenchCoreDeck.cards.map((c) => c.key)).size).toBe(625);
  });

  it('has well-formed lines: four fields, a known tag, and a single typeable word', () => {
    const lines = FRENCH_CORE_WORDS.split('\n').filter((l) => l.trim() !== '');
    for (const line of lines) {
      const parts = line.split('|');
      expect([4, 5], line).toContain(parts.length);
      const [french, english, ipa, tag] = parts as [string, string, string, string];
      expect(french, line).toMatch(/^[a-zàâäçéèêëîïôöùûüÿœæ]+$/i);
      expect(english.trim(), line).not.toBe('');
      expect(ipa.trim(), line).not.toBe('');
      expect(['m', 'f', 'v', 'a', 'x'], line).toContain(tag);
    }
  });

  it('gives every card a cue, IPA and no picture, and keeps the cue free of the French word', () => {
    for (const { card } of frenchCoreDeck.cards) {
      expect(card.photoUrl).toBe('');
      expect(card.phoneticSpelling).toMatch(/^\/.+\/$/);
      const cueWords = card.description.toLowerCase().split(/[^a-zàâçéèêëîïôûùüÿœ]+/);
      expect(cueWords, card.frenchText).not.toContain(card.frenchText.toLowerCase());
    }
  });

  it('puts the article and gender on the back of nouns only', () => {
    expect(parseCoreWordLine('chat|cat|ʃa|m').card.backText).toBe('un chat · masculine');
    expect(parseCoreWordLine('maison|house|mɛzɔ̃|f').card.backText).toBe('une maison · feminine');
    expect(parseCoreWordLine('manger|to eat|mɑ̃ʒe|v').card.backText).toBeNull();
    expect(parseCoreWordLine('rouge|red|ʁuʒ|a').card.backText).toBeNull();
  });
});

describe('parseCoreWordLine cues', () => {
  it('uses the English meaning as the cue unless a fifth field replaces it', () => {
    expect(parseCoreWordLine('chat|cat|ʃa|m').card.description).toBe('cat');
    expect(parseCoreWordLine('taxi|taxi|taksi|m|car with a driver').card).toMatchObject({
      description: 'car with a driver', englishTranslation: 'taxi',
    });
  });
});
