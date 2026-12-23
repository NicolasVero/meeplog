import { useParams } from 'react-router';
import { useBoardGame } from '../api/board-games';
import Loading from '../components/ui/Loading';
import Error from '../components/ui/Error';

export default function BoardGamePage() {
  const id = Number(useParams().id);
  const { data: boardGame, isPending, error } = useBoardGame(id);

  if (isPending) {
    return <Loading />;
  }

  if (error) {
    return <Error />;
  }

  return (
    <>
      {boardGame.thumbnailUrl && <img src={boardGame.thumbnailUrl} alt="" />}
      <p>{boardGame.title}</p>

      <p>{boardGame.bggRating}</p>
      <p>{boardGame.description}</p>
    </>
  );
}
