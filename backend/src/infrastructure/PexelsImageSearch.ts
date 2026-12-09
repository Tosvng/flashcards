import { UpstreamError } from '../domain/errors.js';
import type { ImageSearch, ImageSearchPage } from '../ports/ImageSearch.js';

const PAGE_SIZE = 18;
const TIMEOUT_MS = 8000;

interface PexelsPhoto {
  id: number;
  alt?: string;
  photographer: string;
  photographer_url: string;
  src: { medium: string; large: string };
}

interface PexelsResponse {
  photos: PexelsPhoto[];
  next_page?: string;
}

export class PexelsImageSearch implements ImageSearch {
  constructor(private readonly apiKey: string, private readonly fetchImpl: typeof fetch = fetch) {}

  async search(query: string, page: number): Promise<ImageSearchPage> {
    const url = new URL('https://api.pexels.com/v1/search');
    url.searchParams.set('query', query);
    url.searchParams.set('page', String(page));
    url.searchParams.set('per_page', String(PAGE_SIZE));

    let body: PexelsResponse;
    try {
      const res = await this.fetchImpl(url, { headers: { Authorization: this.apiKey }, signal: AbortSignal.timeout(TIMEOUT_MS) });
      if (!res.ok) throw new Error(`Pexels responded ${res.status}`);
      body = (await res.json()) as PexelsResponse;
    } catch (err) {
      console.error('Image search failed', err);
      throw new UpstreamError('Image search is unavailable right now. Try again in a moment.');
    }

    return {
      results: body.photos.map((p) => ({
        id: String(p.id),
        thumbUrl: p.src.medium,
        imageUrl: p.src.large,
        alt: p.alt?.trim() || query,
        credit: p.photographer,
        creditUrl: p.photographer_url,
      })),
      hasMore: Boolean(body.next_page),
    };
  }
}
