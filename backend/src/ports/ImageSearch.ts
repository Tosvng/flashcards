export interface ImageSearchResult {
  id: string;
  thumbUrl: string;
  /** The URL saved as the card's picture. */
  imageUrl: string;
  alt: string;
  credit: string;
  creditUrl: string;
}

export interface ImageSearchPage {
  results: ImageSearchResult[];
  hasMore: boolean;
}

export interface ImageSearch {
  search(query: string, page: number): Promise<ImageSearchPage>;
}
