import './Header.css';
import { Link } from 'react-router';

export default function Header() {
  return (
    <header>
      <nav>
        <Link to="/">
          <img src="/icon-on-light.svg" alt="Meeplog" />
        </Link>
        <Link to="/board-games">Jeux</Link>
        <Link to="/players">Joueurs</Link>
      </nav>
    </header>
  );
}
