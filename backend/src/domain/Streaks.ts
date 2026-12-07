import { addDays } from './CycleCalendar.js';
import type { IsoDate } from './types.js';

export interface Streaks {
  current: number;
  longest: number;
}

/**
 * Runs of consecutive completed days. A run that ended yesterday still counts as current,
 * so today is never "broken" before the day is over.
 */
export function computeStreaks(completedDates: readonly IsoDate[], today: IsoDate): Streaks {
  const days = new Set(completedDates);

  let longest = 0;
  for (const date of days) {
    if (days.has(addDays(date, -1))) continue;
    let length = 1;
    while (days.has(addDays(date, length))) length++;
    longest = Math.max(longest, length);
  }

  let cursor = days.has(today) ? today : addDays(today, -1);
  let current = 0;
  while (days.has(cursor)) {
    current++;
    cursor = addDays(cursor, -1);
  }
  return { current, longest };
}
