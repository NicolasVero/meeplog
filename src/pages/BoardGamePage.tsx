import { useParams } from 'react-router';
import { useBoardGame } from '../api/board-games';

export default function BoardGamePage() {
  const id = Number(useParams().id);
  const { data: boardGame, isPending, error } = useBoardGame(id);

  if (isPending) {
    return <p>Loading</p>;
  }

  if (error) {
    return <p>Error</p>;
  }

  return <p>{boardGame.title}</p>;
}
