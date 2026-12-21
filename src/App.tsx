import { Route, Routes } from 'react-router';
import BoardGamesPage from './pages/BoardGamesPage';

export default function App() {
  return (
    <Routes>
      <Route index element={<h1>Meeplog</h1>} />
      <Route path="board-games" element={<BoardGamesPage />} />
    </Routes>
  );
}
