import { useNavigate } from 'react-router';
import { useApplySeedDeck } from '../../application/hooks/useApplySeedDeck';
import { useSeedDecks } from '../../application/hooks/useSeedDecks';
import { errorMessage } from '../../domain/errors';
import type { SeedDeckSummary } from '../../domain/types';
import { AppShell } from '../components/AppShell';
import { Button } from '../components/Button';
import { ErrorView, LoadingView } from '../components/StateViews';

const words = (n: number) => `${n} ${n === 1 ? 'word' : 'words'}`;

function DeckCard({ deck }: { deck: SeedDeckSummary }) {
  const navigate = useNavigate();
  const apply = useApplySeedDeck();
  const missing = deck.wordCount - deck.addedCount;
  const complete = missing === 0;

  return (
    <section className="deck-card" aria-labelledby={`deck-${deck.id}`}>
      <h2 id={`deck-${deck.id}`}>{deck.name}</h2>
      <p className="muted small">{deck.language} · {words(deck.wordCount)}</p>
      <p>{deck.description}</p>
      {deck.addedCount > 0 && !complete ? (
        <p className="muted small">{deck.addedCount} of {words(deck.wordCount)} already in your collection.</p>
      ) : null}
      {apply.isSuccess ? (
        <p role="status" className="success">
          {apply.data.added === 0 ? 'Everything was already added.' : `Added ${words(apply.data.added)}. They will join your new cards.`}
        </p>
      ) : null}
      {apply.isError ? <p role="alert" className="error">{errorMessage(apply.error)}</p> : null}
      {complete ? (
        <Button onClick={() => navigate('/')}>Back to today</Button>
      ) : (
        <Button loading={apply.isPending} onClick={() => apply.mutate(deck.id)}>
          {deck.addedCount === 0 ? `Add all ${deck.wordCount} words` : `Add the ${missing} missing ${missing === 1 ? 'word' : 'words'}`}
        </Button>
      )}
    </section>
  );
}

export function StarterWordsScreen() {
  const decks = useSeedDecks();

  return (
    <AppShell title="Starter words" backTo="/">
      <p className="muted">
        Skip typing out your first words. Added words join your new cards, ten a day in random order. Words you have already added or practiced stay exactly as they are.
      </p>
      {decks.isPending ? <LoadingView label="Loading starter words…" /> : null}
      {decks.isError ? <ErrorView message={errorMessage(decks.error)} onRetry={() => void decks.refetch()} /> : null}
      {decks.isSuccess ? decks.data.map((deck) => <DeckCard key={deck.id} deck={deck} />) : null}
      {decks.isSuccess && decks.data.length === 0 ? <p className="muted">No starter words are available yet.</p> : null}
    </AppShell>
  );
}
