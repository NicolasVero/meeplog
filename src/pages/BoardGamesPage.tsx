import { useState } from 'react';
import { useBoardGames } from '../api/board-games';
import BoardGameRow from '../components/BoardGameRow';
import BoardGameCard from '../components/BoardGameCard';
import './BoardGamesPage.css';

export default function BoardGamesPage() {
  const { data: boardGames, isPending, error } = useBoardGames();
  const [view, setView] = useState<'grid' | 'list'>('list');

  if (isPending) {
    return <p>Loading</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div className="board-games-page">
      <div>
        <button onClick={() => setView('grid')}>Grille</button>
        <button onClick={() => setView('list')}>Liste</button>
      </div>
      <ul className="listing" data-view={view}>
        {boardGames.map((boardGame) => (
          <li key={boardGame.id}>
            {view === 'grid' ? <BoardGameCard boardGame={boardGame} /> : <BoardGameRow boardGame={boardGame} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
