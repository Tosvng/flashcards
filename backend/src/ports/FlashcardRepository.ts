import type { Flashcard, NewFlashcard, SeedCard } from '../domain/types.js';

export interface FlashcardRepository {
  /** Returns the card only if it is shared or owned by `userId`. */
  findVisible(userId: number, flashcardId: number): Flashcard | null;
  findManyVisible(userId: number, flashcardIds: number[]): Flashcard[];
  create(userId: number, card: NewFlashcard): Flashcard;
  /** Cards created by `userId`, oldest first. */
  findOwned(userId: number): Flashcard[];
  /** Adds the seed cards `userId` does not have yet, as their own cards. Returns how many were added. */
  addSeedCards(userId: number, cards: SeedCard[]): number;
  /** How many of the given seed keys `userId` already has. */
  countSeeded(userId: number, keys: string[]): number;
  /** Updates a card only if `userId` owns it; returns null otherwise. */
  update(userId: number, flashcardId: number, card: NewFlashcard): Flashcard | null;
}
