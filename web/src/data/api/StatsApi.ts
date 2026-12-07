import type { StatsGateway } from '../../application/ports/StatsGateway';
import type { Stats } from '../../domain/types';
import type { HttpClient } from '../http/HttpClient';

export class StatsApi implements StatsGateway {
  constructor(private readonly http: HttpClient) {}

  get(): Promise<Stats> {
    return this.http.get('/api/stats');
  }
}
