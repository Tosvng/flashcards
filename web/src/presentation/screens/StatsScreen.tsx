import { useStats } from '../../application/hooks/useStats';
import { calendarCells } from '../../domain/calendarGrid';
import { errorMessage } from '../../domain/errors';
import type { LevelStats, Stats } from '../../domain/types';
import { AppShell } from '../components/AppShell';
import { ErrorView, LoadingView } from '../components/StateViews';

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const percent = (r: number) => `${Math.round(r * 100)}%`;

function Summary({ streak }: { streak: Stats['streak'] }) {
  return (
    <dl className="stat-figures">
      <div><dd>{streak.current}</dd><dt>{streak.current === 1 ? 'day in a row' : 'days in a row'}</dt></div>
      <div><dd>{streak.longest}</dd><dt>longest run</dt></div>
      <div><dd>{streak.daysCompleted}</dd><dt>{streak.daysCompleted === 1 ? 'day completed' : 'days completed'}</dt></div>
    </dl>
  );
}

function Calendar({ calendar }: { calendar: Stats['calendar'] }) {
  const cells = calendarCells(calendar.from, calendar.to, calendar.completedDates);
  const total = cells.filter((c) => c.state !== 'pad').length;
  return (
    <section aria-labelledby="calendar-heading">
      <h2 id="calendar-heading" className="section-title">Days you finished</h2>
      <div className="calendar" aria-hidden="true">
        {cells.map((c, i) => <span key={i} className={`day ${c.state}`} title={c.date || undefined} />)}
      </div>
      <p className="muted small">
        {plural(calendar.completedDates.length, 'day')} completed in the last {total}.
      </p>
    </section>
  );
}

function Retention({ levels, completedCards }: { levels: LevelStats[]; completedCards: number }) {
  return (
    <section aria-labelledby="retention-heading">
      <h2 id="retention-heading" className="section-title">Recall by level</h2>
      <ul className="plan retention" aria-label="Recall by level">
        {levels.map((l) => (
          <li key={l.level}>
            <span className="plan-level">Level {l.level}</span>
            <span className="retention-bar" aria-hidden="true">
              <span style={{ width: l.retention === null ? 0 : percent(l.retention) }} />
            </span>
            <span className="retention-value">
              {l.retention === null ? (
                <span className="muted">No answers yet</span>
              ) : (
                <>
                  <strong>{percent(l.retention)}</strong>
                  <span className="muted small"> {l.passes} of {plural(l.attempts, 'answer')}</span>
                </>
              )}
            </span>
          </li>
        ))}
      </ul>
      <p className="muted small">{plural(completedCards, 'word')} completed all seven levels.</p>
    </section>
  );
}

function HardestWords({ words }: { words: Stats['hardestWords'] }) {
  return (
    <section aria-labelledby="hardest-heading">
      <h2 id="hardest-heading" className="section-title">Words that need more time</h2>
      {words.length === 0 ? (
        <p className="muted">Words you miss more than once will appear here.</p>
      ) : (
        <ul className="word-list" aria-label="Words missed most often">
          {words.map((w) => (
            <li key={w.flashcardId} className="word-row">
              <span className="big">{w.frenchText}</span>
              <span className="muted">{w.englishTranslation}</span>
              <span className="muted small">Missed {w.misses} of {plural(w.attempts, 'answer')}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function StatsScreen() {
  const stats = useStats();
  return (
    <AppShell title="Progress" backTo="/">
      {stats.isPending ? <LoadingView label="Loading your progress…" /> : null}
      {stats.isError ? <ErrorView message={errorMessage(stats.error)} onRetry={() => void stats.refetch()} /> : null}
      {stats.isSuccess ? (
        <>
          <Summary streak={stats.data.streak} />
          <Calendar calendar={stats.data.calendar} />
          <Retention levels={stats.data.levels} completedCards={stats.data.completedCards} />
          <HardestWords words={stats.data.hardestWords} />
        </>
      ) : null}
    </AppShell>
  );
}
