import type { ApplySeedDeckResult, SeedDeckSummary } from '../../domain/types';

export interface SeedDeckGateway {
  list(): Promise<SeedDeckSummary[]>;
  /** Adds the deck's missing words to the user's collection. Safe to repeat. */
  apply(deckId: string): Promise<ApplySeedDeckResult>;
}
