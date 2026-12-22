import { usePlayers } from '../api/players';

export default function PlayersPage() {
  const { data: players, isPending, error } = usePlayers();

  if (isPending) {
    return <p>Loading</p>;
  }

  if (error) {
    return <p>Error</p>;
  }

  return (
    <ul>
      {players.map((player) => (
        <li key={player.id}>{player.name}</li>
      ))}
    </ul>
  );
}
