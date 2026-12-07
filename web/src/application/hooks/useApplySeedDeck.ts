import { useMutation, useQueryClient } from '@tanstack/react-query';
import { keys } from '../queryKeys';
import { useServices } from '../ServicesContext';

export function useApplySeedDeck() {
  const { seedDecks } = useServices();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (deckId: string) => seedDecks.apply(deckId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: keys.seedDecks });
      void queryClient.invalidateQueries({ queryKey: keys.session });
      void queryClient.invalidateQueries({ queryKey: keys.myWords });
    },
  });
}
