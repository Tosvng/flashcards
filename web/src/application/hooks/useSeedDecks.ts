import { useQuery } from '@tanstack/react-query';
import { keys } from '../queryKeys';
import { useServices } from '../ServicesContext';

export function useSeedDecks() {
  const { seedDecks } = useServices();
  return useQuery({ queryKey: keys.seedDecks, queryFn: () => seedDecks.list() });
}
