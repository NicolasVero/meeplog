import { useQuery } from '@tanstack/react-query';
import { api } from './client';
import type { BoardGame } from '../types/BoardGame.types';

export function useBoardGames() {
  return useQuery({
    queryKey: ['board-games'],
    queryFn: () => api.get<BoardGame[]>('/board-games'),
  });
}

export function useBoardGame(id: number) {
  return useQuery({
    queryKey: ['board-games', id],
    queryFn: () => api.get<BoardGame>(`/board-games/${id}`),
  });
}
