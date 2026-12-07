import type { SeedDeck } from '../domain/types.js';
import type { SeedDeckCatalog } from '../ports/SeedDeckCatalog.js';

export class StaticSeedDeckCatalog implements SeedDeckCatalog {
  constructor(private readonly decks: readonly SeedDeck[]) {}

  list(): SeedDeck[] {
    return [...this.decks];
  }

  find(id: string): SeedDeck | null {
    return this.decks.find((d) => d.id === id) ?? null;
  }
}
