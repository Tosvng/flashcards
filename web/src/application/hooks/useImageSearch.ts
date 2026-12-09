import { useInfiniteQuery } from '@tanstack/react-query';
import { useServices } from '../ServicesContext';

/** Pages of image results for `query`; idle until the query has text. */
export function useImageSearch(query: string) {
  const { imageSearch } = useServices();
  const trimmed = query.trim();
  return useInfiniteQuery({
    queryKey: ['image-search', trimmed],
    queryFn: ({ pageParam }) => imageSearch.search(trimmed, pageParam),
    initialPageParam: 1,
    getNextPageParam: (last, pages) => (last.hasMore ? pages.length + 1 : undefined),
    enabled: trimmed !== '',
    staleTime: 5 * 60_000,
  });
}
