export interface BoardGame {
  bggId: number | null;
  bggRating: number | null;
  bggSyncedAt: string | null;
  createdAt: string;
  description: string | null;
  id: number;
  imageUrl: string | null;
  maxPlayers: number;
  minPlayers: number;
  playingTime: number | null;
  scoringMode: 'HIGHEST_WINS' | 'LOWEST_WINS' | 'WINNER_ONLY' | 'COOPERATIVE';
  thumbnailUrl: string | null;
  title: string;
  yearPublished: number | null;
}
