import type { ImageSearchGateway } from '../../application/ports/ImageSearchGateway';
import type { ImageSearchPage } from '../../domain/types';
import type { HttpClient } from '../http/HttpClient';

export class ImageSearchApi implements ImageSearchGateway {
  constructor(private readonly http: HttpClient) {}

  search(query: string, page: number): Promise<ImageSearchPage> {
    return this.http.get(`/api/image-search?q=${encodeURIComponent(query)}&page=${page}`);
  }
}
