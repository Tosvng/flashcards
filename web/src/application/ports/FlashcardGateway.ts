import type { Flashcard, NewFlashcard } from '../../domain/types';

export interface FlashcardGateway {
  add(card: NewFlashcard): Promise<Flashcard>;
  /** The words the user added, oldest first. */
  listMine(): Promise<Flashcard[]>;
  update(id: number, card: NewFlashcard): Promise<Flashcard>;
  /** Changes only the picture of a word the user added. */
  updatePhoto(id: number, photoUrl: string): Promise<Flashcard>;
}
