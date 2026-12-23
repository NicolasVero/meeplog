import { useQuery } from '@tanstack/react-query';
import { api } from './client';
import type { Player } from '../types/Players.types';

export function usePlayers() {
  return useQuery({
    queryKey: ['players'],
    queryFn: () => api.get<Player[]>('/players'),
  });
}

export function usePlayer(id: number) {
  return useQuery({
    queryKey: ['players', id],
    queryFn: () => api.get<Player>(`/players/${id}`),
  });
}
