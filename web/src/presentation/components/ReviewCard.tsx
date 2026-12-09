import { useState } from 'react';
import type { DeckCard } from '../../domain/types';

interface Props {
  card: Pick<DeckCard, 'photoUrl' | 'description'>;
  backText?: string | null;
  /** Shows a button to swap the picture (hidden once the card has flipped to its back). */
  onEditPicture?: () => void;
}

/** The prompt: image + description. The French word is never part of the card until the reveal. */
export function ReviewCard({ card, backText, onEditPicture }: Props) {
  const [brokenUrl, setBrokenUrl] = useState<string | null>(null);
  const broken = brokenUrl === card.photoUrl; // tied to the URL so a replacement picture gets a fresh try
  const flipped = Boolean(backText);
  const canEdit = onEditPicture && !flipped;
  return (
    <div className={`card-flip${flipped ? ' flipped' : ''}`}>
    <figure className="card card-front" aria-hidden={flipped || undefined}>
      {card.photoUrl ? (
        <div className="card-media">
          {broken ? (
            <div className="image-missing" role="img" aria-label="Picture could not be loaded">Picture unavailable</div>
          ) : (
            <img src={card.photoUrl} alt="Picture of the word to spell" onError={() => setBrokenUrl(card.photoUrl)} />
          )}
          {canEdit ? (
            <button type="button" className="card-media-edit" aria-label="Change picture" onClick={onEditPicture}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 17l1-4L14.5 2.5a1.4 1.4 0 012 0l1 1a1.4 1.4 0 010 2L7 16l-4 1z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              </svg>
            </button>
          ) : null}
        </div>
      ) : canEdit ? (
        <button type="button" className="add-picture" onClick={onEditPicture}>Add a picture</button>
      ) : null}
      <figcaption className={card.photoUrl ? undefined : 'cue-only'}>{card.description}</figcaption>
    </figure>
    {flipped ? (
      <figure className="card card-back" aria-label="Back of the card">
        <figcaption>{backText}</figcaption>
      </figure>
    ) : null}
    </div>
  );
}
