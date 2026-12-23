import { Route, Routes } from 'react-router';
import BoardGamesPage from './pages/BoardGamesPage';
import BoardGamePage from './pages/BoardGamePage';
import Header from './components/Header';
import PlayersPage from './pages/PlayersPage';
import './App.css';
import PlayerPage from './pages/PlayerPage';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route index element={<h1>Meeplog</h1>} />
          <Route path="board-games" element={<BoardGamesPage />} />
          <Route path="board-games/:id" element={<BoardGamePage />} />
          <Route path="players" element={<PlayersPage />} />
          <Route path="players/:id" element={<PlayerPage />} />
        </Routes>
      </main>
    </>
  );
}
