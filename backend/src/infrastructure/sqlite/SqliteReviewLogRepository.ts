import type { CardLevel, LevelAttempts, MissedCard, ReviewLogEntry } from '../../domain/types.js';
import type { ReviewLogRepository } from '../../ports/ReviewLogRepository.js';
import type { Db } from './database.js';

export class SqliteReviewLogRepository implements ReviewLogRepository {
  constructor(private readonly db: Db) {}

  append(userId: number, e: ReviewLogEntry): void {
    this.db
      .prepare(
        `INSERT INTO review_log (user_id, flashcard_id, session_date, cycle_day, level_before, level_after,
                                 spelling_correct, pronunciation_correct, passed, attempted_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        userId, e.flashcardId, e.sessionDate, e.cycleDay, e.levelBefore, e.levelAfter,
        Number(e.spellingCorrect), Number(e.pronunciationCorrect), Number(e.passed), e.attemptedAt,
      );
  }

  attemptsByLevel(userId: number): LevelAttempts[] {
    return (
      this.db
        .prepare('SELECT level_before AS level, COUNT(*) AS attempts, SUM(passed) AS passes FROM review_log WHERE user_id = ? GROUP BY level_before ORDER BY level_before')
        .all(userId) as Array<{ level: number; attempts: number; passes: number }>
    ).map((r) => ({ level: r.level as CardLevel, attempts: r.attempts, passes: r.passes }));
  }

  mostMissed(userId: number, limit: number, minMisses: number): MissedCard[] {
    return (
      this.db
        .prepare(
          `SELECT flashcard_id, COUNT(*) AS attempts, SUM(1 - passed) AS misses
           FROM review_log
           WHERE user_id = ?
             AND flashcard_id IN (SELECT flashcard_id FROM flashcards WHERE owner_user_id IS NULL OR owner_user_id = ?)
           GROUP BY flashcard_id
           HAVING misses >= ?
           ORDER BY misses DESC, attempts ASC, flashcard_id
           LIMIT ?`,
        )
        .all(userId, userId, minMisses, limit) as Array<{ flashcard_id: number; attempts: number; misses: number }>
    ).map((r) => ({ flashcardId: r.flashcard_id, attempts: r.attempts, misses: r.misses }));
  }
}
