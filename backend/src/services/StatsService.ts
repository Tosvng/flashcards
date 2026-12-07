import { addDays } from '../domain/CycleCalendar.js';
import { computeStreaks } from '../domain/Streaks.js';
import { COMPLETED, LEVELS, type CardLevel, type IsoDate, type Level } from '../domain/types.js';
import type { CardStateRepository } from '../ports/CardStateRepository.js';
import type { FlashcardRepository } from '../ports/FlashcardRepository.js';
import type { ReviewLogRepository } from '../ports/ReviewLogRepository.js';
import type { SessionRepository } from '../ports/SessionRepository.js';
import type { TodayResolver } from './TodayResolver.js';

const CALENDAR_DAYS = 84;
const HARDEST_LIMIT = 10;
const HARDEST_MIN_MISSES = 2;

export interface LevelStats {
  level: Level;
  cards: number;
  attempts: number;
  passes: number;
  /** passes / attempts, or null before the first answer at this level. */
  retention: number | null;
}

export interface HardWord {
  flashcardId: number;
  frenchText: string;
  englishTranslation: string;
  attempts: number;
  misses: number;
}

export interface StatsView {
  today: IsoDate;
  streak: { current: number; longest: number; daysCompleted: number };
  calendar: { from: IsoDate; to: IsoDate; completedDates: IsoDate[] };
  levels: LevelStats[];
  completedCards: number;
  hardestWords: HardWord[];
}

export class StatsService {
  constructor(
    private readonly sessions: SessionRepository,
    private readonly cardStates: CardStateRepository,
    private readonly flashcards: FlashcardRepository,
    private readonly reviewLog: ReviewLogRepository,
    private readonly todayResolver: TodayResolver,
  ) {}

  get(userId: number): StatsView {
    const { today } = this.todayResolver.resolve(userId);

    const completed = this.sessions.listCompletedDates(userId);
    const { current, longest } = computeStreaks(completed, today);
    const from = addDays(today, -(CALENDAR_DAYS - 1));

    const cardCounts = this.cardStates.countsByLevel(userId);
    const attempts = new Map<CardLevel, { attempts: number; passes: number }>(
      this.reviewLog.attemptsByLevel(userId).map((a) => [a.level, a]),
    );
    const levels = LEVELS.map((level): LevelStats => {
      const a = attempts.get(level) ?? { attempts: 0, passes: 0 };
      return {
        level,
        cards: cardCounts.get(level) ?? 0,
        attempts: a.attempts,
        passes: a.passes,
        retention: a.attempts === 0 ? null : a.passes / a.attempts,
      };
    });

    const missed = this.reviewLog.mostMissed(userId, HARDEST_LIMIT, HARDEST_MIN_MISSES);
    const cardsById = new Map(
      this.flashcards.findManyVisible(userId, missed.map((m) => m.flashcardId)).map((c) => [c.flashcardId, c]),
    );
    const hardestWords = missed.flatMap((m) => {
      const card = cardsById.get(m.flashcardId);
      return card
        ? [{ flashcardId: m.flashcardId, frenchText: card.frenchText, englishTranslation: card.englishTranslation, attempts: m.attempts, misses: m.misses }]
        : [];
    });

    return {
      today,
      streak: { current, longest, daysCompleted: completed.length },
      calendar: { from, to: today, completedDates: completed.filter((d) => d >= from && d <= today) },
      levels,
      completedCards: cardCounts.get(COMPLETED) ?? 0,
      hardestWords,
    };
  }
}
