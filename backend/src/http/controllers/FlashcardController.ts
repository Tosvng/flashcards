import type { Request, Response } from 'express';
import type { NewFlashcard } from '../../domain/types.js';
import type { FlashcardService } from '../../services/FlashcardService.js';
import { userIdOf } from '../middleware/authenticate.js';

export class FlashcardController {
  constructor(private readonly flashcards: FlashcardService) {}

  get = (req: Request, res: Response): void => {
    const { id } = req.params as unknown as { id: number };
    res.json(this.flashcards.get(userIdOf(req), id));
  };

  list = (req: Request, res: Response): void => {
    res.json(this.flashcards.listOwned(userIdOf(req)));
  };

  update = (req: Request, res: Response): void => {
    const { id } = req.params as unknown as { id: number };
    res.json(this.flashcards.update(userIdOf(req), id, req.body as NewFlashcard));
  };

  updatePhoto = (req: Request, res: Response): void => {
    const { id } = req.params as unknown as { id: number };
    const { photoUrl } = req.body as { photoUrl: string };
    res.json(this.flashcards.updatePhoto(userIdOf(req), id, photoUrl));
  };

  create = (req: Request, res: Response): void => {
    res.status(201).json(this.flashcards.add(userIdOf(req), req.body as NewFlashcard));
  };
}
