import type { Request, Response } from 'express';
import type { ImageSearch } from '../../ports/ImageSearch.js';

export class ImageSearchController {
  constructor(private readonly images: ImageSearch) {}

  search = async (req: Request, res: Response): Promise<void> => {
    const { q, page } = res.locals.query as { q: string; page: number };
    res.json(await this.images.search(q, page));
  };
}
