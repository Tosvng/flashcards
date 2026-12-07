import type { Stats } from '../../domain/types';

export interface StatsGateway {
  get(): Promise<Stats>;
}
