import type { FlashcardGateway } from '../../application/ports/FlashcardGateway';
import type { Flashcard, NewFlashcard } from '../../domain/types';
import type { HttpClient } from '../http/HttpClient';

export class FlashcardApi implements FlashcardGateway {
  constructor(private readonly http: HttpClient) {}

  add(card: NewFlashcard): Promise<Flashcard> {
    return this.http.post('/api/flashcards', card);
  }

  listMine(): Promise<Flashcard[]> {
    return this.http.get('/api/flashcards');
  }

  update(id: number, card: NewFlashcard): Promise<Flashcard> {
    return this.http.put(`/api/flashcards/${id}`, card);
  }

  updatePhoto(id: number, photoUrl: string): Promise<Flashcard> {
    return this.http.patch(`/api/flashcards/${id}/photo`, { photoUrl });
  }
}
