import { Link } from 'react-router';
import { usePlayers } from '../api/players';
import Loading from '../components/ui/Loading';
import Error from '../components/ui/Error';

export default function PlayersPage() {
  const { data: players, isPending, error } = usePlayers();

  if (isPending) {
    return <Loading />;
  }

  if (error) {
    return <Error />;
  }

  return (
    <ul>
      {players.map((player) => (
        <li key={player.id}>
          <Link to={`/players/${player.id}`}>{player.name}</Link>
        </li>
      ))}
    </ul>
  );
}
