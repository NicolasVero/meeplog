import { Link } from 'react-router';
import type { BoardGame } from '../types/BoardGame.types';
import './BoardGameCard.css';

interface Props {
  boardGame: BoardGame;
}

export default function BoardGameRow({ boardGame }: Props) {
  return (
    <Link className="board-game-card" to={`/board-games/${boardGame.id}`}>
      {boardGame.thumbnailUrl && <img src={boardGame.thumbnailUrl} alt="" loading="lazy" />}
      <p>{boardGame.title}</p>
    </Link>
  );
}
