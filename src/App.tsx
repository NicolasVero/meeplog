import { Route, Routes } from 'react-router';

export default function App() {
  return (
    <Routes>
      <Route index element={<h1>Meeplog</h1>} />
    </Routes>
  );
}
