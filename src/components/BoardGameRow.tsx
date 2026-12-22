import { Link } from 'react-router';
import type { BoardGame } from '../types/BoardGame.types';

interface Props {
  boardGame: BoardGame;
}

export default function BoardGameRow({ boardGame }: Props) {
  return (
    <Link to={`/board-games/${boardGame.id}`}>
      {boardGame.title}
      {boardGame.thumbnailUrl && <img src={boardGame.thumbnailUrl} alt="" loading="lazy" />}
      {boardGame.description}
      {boardGame.maxPlayers}
      {boardGame.minPlayers}
    </Link>
  );
}
