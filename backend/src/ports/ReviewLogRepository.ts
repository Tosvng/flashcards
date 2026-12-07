import type { LevelAttempts, MissedCard, ReviewLogEntry } from '../domain/types.js';

export interface ReviewLogRepository {
  append(userId: number, entry: ReviewLogEntry): void;
  /** Attempts and passes grouped by the level the card was at when answered. */
  attemptsByLevel(userId: number): LevelAttempts[];
  /** Cards still visible to the user, missed at least `minMisses` times, most missed first. */
  mostMissed(userId: number, limit: number, minMisses: number): MissedCard[];
}
