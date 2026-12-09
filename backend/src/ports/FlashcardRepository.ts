import type { Flashcard, NewFlashcard, SeedCard } from '../domain/types.js';

export interface FlashcardRepository {
  /** Returns the card only if it is shared or owned by `userId`. */
  findVisible(userId: number, flashcardId: number): Flashcard | null;
  findManyVisible(userId: number, flashcardIds: number[]): Flashcard[];
  create(userId: number, card: NewFlashcard): Flashcard;
  /** Cards created by `userId`, oldest first. */
  findOwned(userId: number): Flashcard[];
  /**
   * Adds the seed cards `userId` does not have yet, as their own cards. A card counts as already
   * had when it came from the same deck or the user added the same word themselves. Returns how many were added.
   */
  addSeedCards(userId: number, cards: SeedCard[]): number;
  /** How many of the given seed cards `userId` already has (same rule as `addSeedCards`). */
  countPresentSeedCards(userId: number, cards: SeedCard[]): number;
  /** Updates a card only if `userId` owns it; returns null otherwise. */
  update(userId: number, flashcardId: number, card: NewFlashcard): Flashcard | null;
  /** Replaces only the picture, if `userId` owns the card; returns null otherwise. */
  updatePhoto(userId: number, flashcardId: number, photoUrl: string): Flashcard | null;
}
