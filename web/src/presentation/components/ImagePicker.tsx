import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { useImageSearch } from '../../application/hooks/useImageSearch';
import { errorMessage } from '../../domain/errors';
import type { ImageSearchResult } from '../../domain/types';
import { Button } from './Button';

interface Props {
  /** Searched straight away when not blank. */
  initialQuery?: string;
  /** Resolves once the choice is saved; a rejection keeps the dialog open and shows the error. */
  onSelect: (result: ImageSearchResult) => Promise<unknown> | void;
  onClose: () => void;
}

const FOCUSABLE = 'button:not(:disabled), input:not(:disabled), a[href]';

/** A modal for finding a picture: search, pick a result, done. Escape or the backdrop closes it. */
export function ImagePicker({ initialQuery = '', onSelect, onClose }: Props) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState(initialQuery);
  const [query, setQuery] = useState(initialQuery.trim());
  const [choosing, setChoosing] = useState<string | null>(null);
  const [chooseError, setChooseError] = useState<string | null>(null);
  const search = useImageSearch(query);
  const results = search.data?.pages.flatMap((p) => p.results) ?? [];

  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus();
    };
  }, []);

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onClose();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = [...(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])];
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    setChooseError(null);
    setQuery(draft.trim());
  }

  async function choose(result: ImageSearchResult) {
    setChoosing(result.id);
    setChooseError(null);
    try {
      await onSelect(result);
    } catch (err) {
      setChooseError(errorMessage(err));
      setChoosing(null);
    }
  }

  return (
    <div className="picker-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div ref={dialogRef} className="picker" role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={onKeyDown}>
        <header className="picker-header">
          <h2 id={titleId}>Find a picture</h2>
          <button type="button" className="picker-close" aria-label="Close" onClick={onClose}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </header>

        <form className="picker-search" role="search" onSubmit={submit}>
          <input
            ref={inputRef}
            type="search"
            aria-label="Search for a picture"
            placeholder="Search for a picture…"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            autoCapitalize="none"
            autoComplete="off"
            enterKeyHint="search"
          />
          <Button type="submit" disabled={draft.trim() === ''}>Search</Button>
        </form>

        <div className="picker-body">
          {query === '' ? <p className="muted center-text">Type a word to see pictures.</p> : null}
          {query !== '' && search.isPending ? <p className="muted center-text" role="status">Searching…</p> : null}
          {search.isError ? (
            <div className="stack" role="alert">
              <p className="error center-text">{errorMessage(search.error)}</p>
              <Button variant="secondary" onClick={() => void search.refetch()}>Try again</Button>
            </div>
          ) : null}
          {search.isSuccess && results.length === 0 ? <p className="muted center-text">No pictures found. Try a different word.</p> : null}

          {results.length > 0 ? (
            <ul className="picker-grid">
              {results.map((r) => (
                <li key={r.id}>
                  <button
                    type="button"
                    className="picker-result"
                    aria-label={`Use this picture: ${r.alt}`}
                    aria-busy={choosing === r.id || undefined}
                    disabled={choosing !== null}
                    onClick={() => void choose(r)}
                  >
                    <img src={r.thumbUrl} alt="" loading="lazy" />
                    {choosing === r.id ? <span className="spinner picker-spinner" aria-hidden="true" /> : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          {chooseError ? <p role="alert" className="error center-text">{chooseError}</p> : null}

          {search.hasNextPage ? (
            <Button variant="secondary" loading={search.isFetchingNextPage} disabled={choosing !== null} onClick={() => void search.fetchNextPage()}>
              Show more
            </Button>
          ) : null}
        </div>

        <footer className="picker-footer muted">
          Photos from <a href="https://www.pexels.com" target="_blank" rel="noreferrer">Pexels</a>
        </footer>
      </div>
    </div>
  );
}
