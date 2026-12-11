import Home from './pages/Home';
import LastPieceDoc from './pages/LastPieceDoc';

// Two pages: the full Last Piece doc at /the-last-piece, and the homepage at every other address.
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/the-last-piece') return <LastPieceDoc />;
  return <Home />;
}
