export type DayState = 'done' | 'open' | 'today' | 'pad';

export interface DayCell {
  date: string;
  state: DayState;
}

const dayMs = 86_400_000;
const toMs = (date: string) => Date.parse(`${date}T00:00:00Z`);
const toDate = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** Days from `from` to `to` laid out in week columns (Monday first); pads the first week so weekdays line up. */
export function calendarCells(from: string, to: string, completedDates: readonly string[]): DayCell[] {
  const done = new Set(completedDates);
  const mondayFirstOffset = (new Date(toMs(from)).getUTCDay() + 6) % 7;
  const cells: DayCell[] = Array.from({ length: mondayFirstOffset }, () => ({ date: '', state: 'pad' }));
  for (let ms = toMs(from); ms <= toMs(to); ms += dayMs) {
    const date = toDate(ms);
    const state: DayState = done.has(date) ? 'done' : date === to ? 'today' : 'open';
    cells.push({ date, state });
  }
  return cells;
}
