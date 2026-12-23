import { useState } from 'react';
import { useBoardGames } from '../api/board-games';
import BoardGameRow from '../components/BoardGameRow';
import BoardGameCard from '../components/BoardGameCard';
import './BoardGamesPage.css';
import { Input } from '@mantine/core';
import Icon from '../components/ui/Icon';
import Loading from '../components/ui/Loading';
import Error from '../components/ui/Error';

export default function BoardGamesPage() {
  const { data: boardGames, isPending, error } = useBoardGames();
  const [view, setView] = useState<'grid' | 'list'>('list');
  const [searchTerm, setSearchTerm] = useState('');

  if (isPending) {
    return <Loading />;
  }

  if (error) {
    return <Error />;
  }

  const filteredBoardGames = boardGames.filter((boardGame) => {
    return boardGame.title.toLowerCase().includes(searchTerm.toLowerCase().trim());
  });

  return (
    <div className="board-games-page">
      <div>
        <button onClick={() => setView('grid')}>
          <Icon name="grid" />
          Grille
        </button>
        <button onClick={() => setView('list')}>
          <Icon name="bars" />
          Liste
        </button>
        <Input placeholder="Recherche" onChange={(e) => setSearchTerm(e.target.value)} />
      </div>
      <ul className="listing" data-view={view}>
        {filteredBoardGames.map((boardGame) => (
          <li key={boardGame.id}>
            {view === 'grid' ? <BoardGameCard boardGame={boardGame} /> : <BoardGameRow boardGame={boardGame} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
