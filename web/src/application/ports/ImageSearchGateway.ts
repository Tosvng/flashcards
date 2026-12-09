import type { ImageSearchPage } from '../../domain/types';

export interface ImageSearchGateway {
  /** `page` starts at 1. */
  search(query: string, page: number): Promise<ImageSearchPage>;
}
