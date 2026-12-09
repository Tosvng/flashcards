import { UnavailableError } from '../domain/errors.js';
import type { ImageSearch, ImageSearchPage } from '../ports/ImageSearch.js';

/** Used when no image search API key is configured; every search says so. */
export class UnconfiguredImageSearch implements ImageSearch {
  async search(): Promise<ImageSearchPage> {
    throw new UnavailableError('Image search is not set up on this server. Paste an image link instead.');
  }
}
