import type { SeedDeckGateway } from '../../application/ports/SeedDeckGateway';
import type { ApplySeedDeckResult, SeedDeckSummary } from '../../domain/types';
import type { HttpClient } from '../http/HttpClient';

export class SeedDeckApi implements SeedDeckGateway {
  constructor(private readonly http: HttpClient) {}

  list(): Promise<SeedDeckSummary[]> {
    return this.http.get('/api/seed-decks');
  }

  apply(deckId: string): Promise<ApplySeedDeckResult> {
    return this.http.post(`/api/seed-decks/${encodeURIComponent(deckId)}/apply`, {});
  }
}
