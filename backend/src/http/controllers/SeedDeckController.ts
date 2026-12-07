import type { Request, Response } from 'express';
import type { SeedDeckService } from '../../services/SeedDeckService.js';
import { userIdOf } from '../middleware/authenticate.js';

export class SeedDeckController {
  constructor(private readonly seedDecks: SeedDeckService) {}

  list = (req: Request, res: Response): void => {
    res.json(this.seedDecks.list(userIdOf(req)));
  };

  apply = (req: Request, res: Response): void => {
    const { id } = req.params as unknown as { id: string };
    res.json(this.seedDecks.apply(userIdOf(req), id));
  };
}
