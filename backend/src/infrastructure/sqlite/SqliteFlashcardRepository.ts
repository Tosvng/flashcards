import type { Flashcard, NewFlashcard, SeedCard } from '../../domain/types.js';
import type { FlashcardRepository } from '../../ports/FlashcardRepository.js';
import type { Db } from './database.js';

interface Row {
  flashcard_id: number;
  owner_user_id: number | null;
  sort_order: number;
  french_text: string;
  english_translation: string;
  photo_url: string;
  description: string;
  phonetic_spelling: string | null;
  back_text: string | null;
  created_at: string;
}

const toFlashcard = (r: Row): Flashcard => ({
  flashcardId: r.flashcard_id,
  ownerUserId: r.owner_user_id,
  sortOrder: r.sort_order,
  frenchText: r.french_text,
  englishTranslation: r.english_translation,
  photoUrl: r.photo_url,
  description: r.description,
  phoneticSpelling: r.phonetic_spelling,
  backText: r.back_text,
  createdAt: r.created_at,
});

export class SqliteFlashcardRepository implements FlashcardRepository {
  constructor(private readonly db: Db) {}

  findVisible(userId: number, flashcardId: number): Flashcard | null {
    const row = this.db
      .prepare('SELECT * FROM flashcards WHERE flashcard_id = ? AND (owner_user_id IS NULL OR owner_user_id = ?)')
      .get(flashcardId, userId) as Row | undefined;
    return row ? toFlashcard(row) : null;
  }

  findManyVisible(userId: number, flashcardIds: number[]): Flashcard[] {
    if (flashcardIds.length === 0) return [];
    const marks = flashcardIds.map(() => '?').join(',');
    const rows = this.db
      .prepare(`SELECT * FROM flashcards WHERE flashcard_id IN (${marks}) AND (owner_user_id IS NULL OR owner_user_id = ?)`)
      .all(...flashcardIds, userId) as Row[];
    return rows.map(toFlashcard);
  }

  create(userId: number, card: NewFlashcard): Flashcard {
    const id = Number(
      this.db
        .prepare(
          `INSERT INTO flashcards (owner_user_id, sort_order, french_text, english_translation, photo_url, description, phonetic_spelling, back_text)
           VALUES (?, (SELECT COALESCE(MAX(sort_order), 0) + 1 FROM flashcards), ?, ?, ?, ?, ?, ?)`,
        )
        .run(userId, card.frenchText, card.englishTranslation, card.photoUrl, card.description, card.phoneticSpelling, card.backText).lastInsertRowid,
    );
    return this.findVisible(userId, id)!;
  }

  addSeedCards(userId: number, cards: SeedCard[]): number {
    const present = this.presentSeedKeys(userId, cards);
    const insert = this.db.prepare(
      `INSERT INTO flashcards (owner_user_id, sort_order, french_text, english_translation, photo_url, description, phonetic_spelling, back_text, seed_key)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT (owner_user_id, seed_key) WHERE seed_key IS NOT NULL DO NOTHING`,
    );
    let sortOrder = (this.db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS m FROM flashcards').get() as { m: number }).m;
    let added = 0;
    for (const { key, card } of cards) {
      if (present.has(key)) continue;
      added += insert.run(userId, ++sortOrder, card.frenchText, card.englishTranslation, card.photoUrl, card.description, card.phoneticSpelling, card.backText, key).changes;
    }
    return added;
  }

  countPresentSeedCards(userId: number, cards: SeedCard[]): number {
    return this.presentSeedKeys(userId, cards).size;
  }

  /** Seed cards the user already has, either from this deck or as a word they added themselves. */
  private presentSeedKeys(userId: number, cards: SeedCard[]): Set<string> {
    const rows = this.db
      .prepare('SELECT seed_key, french_text FROM flashcards WHERE owner_user_id = ?')
      .all(userId) as Array<{ seed_key: string | null; french_text: string }>;
    const keys = new Set(rows.flatMap((r) => (r.seed_key ? [r.seed_key] : [])));
    const words = new Set(rows.map((r) => r.french_text.toLowerCase()));
    return new Set(cards.filter((c) => keys.has(c.key) || words.has(c.card.frenchText.toLowerCase())).map((c) => c.key));
  }

  findOwned(userId: number): Flashcard[] {
    const rows = this.db
      .prepare('SELECT * FROM flashcards WHERE owner_user_id = ? ORDER BY sort_order')
      .all(userId) as Row[];
    return rows.map(toFlashcard);
  }

  update(userId: number, flashcardId: number, card: NewFlashcard): Flashcard | null {
    const { changes } = this.db
      .prepare(
        `UPDATE flashcards SET french_text = ?, english_translation = ?, photo_url = ?, description = ?, phonetic_spelling = ?, back_text = ?
         WHERE flashcard_id = ? AND owner_user_id = ?`,
      )
      .run(card.frenchText, card.englishTranslation, card.photoUrl, card.description, card.phoneticSpelling, card.backText, flashcardId, userId);
    return changes > 0 ? this.findVisible(userId, flashcardId) : null;
  }

  updatePhoto(userId: number, flashcardId: number, photoUrl: string): Flashcard | null {
    const { changes } = this.db
      .prepare('UPDATE flashcards SET photo_url = ? WHERE flashcard_id = ? AND owner_user_id = ?')
      .run(photoUrl, flashcardId, userId);
    return changes > 0 ? this.findVisible(userId, flashcardId) : null;
  }
}
