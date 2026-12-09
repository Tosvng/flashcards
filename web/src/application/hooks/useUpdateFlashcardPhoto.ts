import { useMutation, useQueryClient } from '@tanstack/react-query';
import { keys } from '../queryKeys';
import { useServices } from '../ServicesContext';

export function useUpdateFlashcardPhoto(id: number) {
  const { flashcards } = useServices();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (photoUrl: string) => flashcards.updatePhoto(id, photoUrl),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: keys.myWords });
      void queryClient.invalidateQueries({ queryKey: keys.deck });
    },
  });
}
