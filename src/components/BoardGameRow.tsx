import { Link } from 'react-router';
import type { BoardGame } from '../types/BoardGame.types';
import './BoardGameRow.css';
import { limitText } from '../utils/textHelpers';

interface Props {
  boardGame: BoardGame;
}

export default function BoardGameRow({ boardGame }: Props) {
  return (
    <Link className="board-game-row" to={`/board-games/${boardGame.id}`}>
      <div className="aa">
        {boardGame.thumbnailUrl && <img src={boardGame.thumbnailUrl} alt="" loading="lazy" />}
        <h2>{boardGame.title}</h2>
      </div>
      <p className="description">{limitText(boardGame.description)}</p>
      <span>
        {boardGame.minPlayers} - {boardGame.maxPlayers}
      </span>
    </Link>
  );
}
