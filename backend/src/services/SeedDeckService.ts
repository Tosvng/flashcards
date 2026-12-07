import { NotFoundError } from '../domain/errors.js';
import type { SeedDeck } from '../domain/types.js';
import type { FlashcardRepository } from '../ports/FlashcardRepository.js';
import type { SeedDeckCatalog } from '../ports/SeedDeckCatalog.js';
import type { UnitOfWork } from '../ports/UnitOfWork.js';

export interface SeedDeckSummary {
  id: string;
  name: string;
  description: string;
  language: string;
  wordCount: number;
  /** How many of the deck's words are already in the user's collection. */
  addedCount: number;
}

export interface ApplyResult {
  deck: SeedDeckSummary;
  /** Words added by this call (0 when the deck was already fully added). */
  added: number;
}

export class SeedDeckService {
  constructor(
    private readonly catalog: SeedDeckCatalog,
    private readonly flashcards: FlashcardRepository,
    private readonly uow: UnitOfWork,
  ) {}

  list(userId: number): SeedDeckSummary[] {
    return this.catalog.list().map((deck) => this.summarize(userId, deck));
  }

  /** Copies the deck's missing words into the user's own collection, where they join the New pool. */
  apply(userId: number, deckId: string): ApplyResult {
    const deck = this.catalog.find(deckId);
    if (!deck) throw new NotFoundError('Starter deck not found');
    const added = this.uow.run(() => this.flashcards.addSeedCards(userId, deck.cards));
    return { deck: this.summarize(userId, deck), added };
  }

  private summarize(userId: number, deck: SeedDeck): SeedDeckSummary {
    return {
      id: deck.id,
      name: deck.name,
      description: deck.description,
      language: deck.language,
      wordCount: deck.cards.length,
      addedCount: this.flashcards.countSeeded(userId, deck.cards.map((c) => c.key)),
    };
  }
}
