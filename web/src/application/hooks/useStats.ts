import { useQuery } from '@tanstack/react-query';
import { keys } from '../queryKeys';
import { useServices } from '../ServicesContext';

export function useStats() {
  const { stats } = useServices();
  return useQuery({ queryKey: keys.stats, queryFn: () => stats.get(), refetchOnWindowFocus: true });
}
