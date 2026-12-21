import { useBoardGames } from '../api/board-games';
import BoardGameRow from '../components/BoardGameRow';

export default function BoardGamesPage() {
  const { data: boardGames, isPending, error } = useBoardGames();

  if (isPending) {
    return <p>Loading</p>;
  }

  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <ul>
      {boardGames.map((boardGame) => (
        <li key={boardGame.id}>
          <BoardGameRow boardGame={boardGame} />
        </li>
      ))}
    </ul>
  );
}
