import { useParams } from 'react-router';
import { usePlayer } from '../api/players';
import Loading from '../components/ui/Loading';
import Error from '../components/ui/Error';

export default function PlayerPage() {
  const id = Number(useParams().id);
  const { data: player, isPending, error } = usePlayer(id);

  if (isPending) {
    return <Loading />;
  }

  if (error) {
    return <Error />;
  }

  return <p>{player.name}</p>;
}
