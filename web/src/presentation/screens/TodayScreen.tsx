import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useLoadMoreCards } from '../../application/hooks/useLoadMoreCards';
import { useStartSession } from '../../application/hooks/useStartSession';
import { useTodaySession } from '../../application/hooks/useTodaySession';
import { errorMessage } from '../../domain/errors';
import { sessionHeadline } from '../../domain/sessionLabels';
import { AppShell } from '../components/AppShell';
import { Button } from '../components/Button';
import { CatchUpNotice } from '../components/CatchUpNotice';
import { ErrorView, LoadingView } from '../components/StateViews';

const cards = (n: number) => `${n} new ${n === 1 ? 'card' : 'cards'}`;

export function TodayScreen() {
  const navigate = useNavigate();
  const today = useTodaySession();
  const start = useStartSession();
  const more = useLoadMoreCards();
  const [skipNew, setSkipNew] = useState(false);

  if (today.isPending) return <AppShell title="Flashcards"><LoadingView label="Loading today's session…" /></AppShell>;
  if (today.isError) {
    return <AppShell title="Flashcards"><ErrorView message={errorMessage(today.error)} onRetry={() => void today.refetch()} /></AppShell>;
  }

  const s = today.data;
  const complete = s.status === 'complete';
  const inProgress = s.status === 'in_progress';

  async function begin() {
    const started = await start.mutateAsync(skipNew).catch(() => null);
    if (started && started.status !== 'complete') navigate('/review');
  }

  async function loadMore() {
    const reopened = await more.mutateAsync().catch(() => null);
    if (reopened) navigate('/review');
  }

  const total = s.levelCounts.reduce((sum, l) => sum + l.count, 0);
  const levelWord = s.levelCounts.length === 1 ? 'level' : 'levels';

  return (
    <AppShell title="Flashcards">
      <div className="today-head">
        <h2 className="title">{sessionHeadline(s)}</h2>
        <p className="muted">
          {complete
            ? "You have finished today's review. See you tomorrow!"
            : total === 0
              ? 'Nothing to review yet'
              : `${total} ${total === 1 ? 'word' : 'words'} to review across ${s.levelCounts.length} ${levelWord}`}
        </p>
      </div>

      {!complete ? (
        <>
          {s.levelCounts.length > 0 ? (
            <ul className="plan" aria-label="Words to review per level">
              {s.levelCounts.map(({ level, count }) => (
                <li key={level} className={count === 0 ? 'empty' : undefined}>
                  <span className="plan-level">Level {level}</span>
                  <span className="plan-count">
                    <strong>{count}</strong> {count === 1 ? 'word' : 'words'}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="muted small">
            {s.started ? `${cards(s.newCardsAdded)} added today` : s.skipNewCards ? 'No new cards today' : `${cards(s.newCardsAdded)} will be added`}
          </p>
        </>
      ) : null}

      {!s.started && s.isCatchUp ? <CatchUpNotice levelsDue={s.levelsDue} skipNewCards={skipNew} onChangeSkip={setSkipNew} /> : null}

      {!s.started && s.newCardsAdded === 0 ? (
        <p className="muted small">
          You have no new words waiting. Add your own words, or <Link to="/starter-words">start with a ready-made list</Link>.
        </p>
      ) : null}

      {more.isError ? <p role="alert" className="error">{errorMessage(more.error)}</p> : null}
      {start.isError ? <p role="alert" className="error">{errorMessage(start.error)}</p> : null}

      <div className="today-actions">
        {!complete ? (
          <Button loading={start.isPending} onClick={inProgress ? () => navigate('/review') : () => void begin()}>
            {inProgress ? 'Continue reviewing' : 'Start review'}
          </Button>
        ) : (
          <Button loading={more.isPending} onClick={() => void loadMore()}>Load more new cards</Button>
        )}
        <div className="action-pair">
          <Button variant="secondary" onClick={() => navigate('/add')}>Add a word</Button>
          <Button variant="secondary" onClick={() => navigate('/words')}>My words</Button>
        </div>
        <Link to="/progress" className="quiet-link">See your progress</Link>
      </div>
    </AppShell>
  );
}
