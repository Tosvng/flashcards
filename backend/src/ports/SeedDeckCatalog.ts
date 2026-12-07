import type { SeedDeck } from '../domain/types.js';

export interface SeedDeckCatalog {
  list(): SeedDeck[];
  find(id: string): SeedDeck | null;
}
