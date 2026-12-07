import type { Request, Response } from 'express';
import type { StatsService } from '../../services/StatsService.js';
import { userIdOf } from '../middleware/authenticate.js';

export class StatsController {
  constructor(private readonly stats: StatsService) {}

  get = (req: Request, res: Response): void => {
    res.json(this.stats.get(userIdOf(req)));
  };
}
