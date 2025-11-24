import { useState } from 'react';

// Components
import Navbar from './components/Navbar';
import SearchForm from './components/SearchForm';
import ErrorAlert from './components/ErrorAlert';
import EmptyState from './components/EmptyState';
import ResultsList from './components/ResultsList';

const App = () => {
  const [steamId, setSteamId] = useState('');
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [maxPlaytime, setMaxPlaytime] = useState(0);

  const handleFetch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setGames([]);
    setHasSearched(true);

    if (!steamId.trim()) {
      setError('Please enter a SteamID.');
      setLoading(false);
      return;
    }

    if (steamId.length < 3) {
      setError('Invalid SteamID64 format.');
      setLoading(false);
      return;
    }

    const response = await fetch(`/api/games?steamid=${steamId}`);

    const data = await response.json();

    const sortedData = data.response.games.sort((a, b) => b.playtime_forever - a.playtime_forever);

    setGames(sortedData);

    if (sortedData.length > 0) {
      setMaxPlaytime(sortedData[0].playtime_forever);
    }

    setLoading(false);
  };

  return (
    <div className='min-h-screen bg-[#050b14] text-[#e2e8f0] font-sans selection:bg-[#ef4444] selection:text-white relative overflow-hidden flex flex-col items-center py-10 px-4'>
      <div className='scanlines pointer-events-none h-full w-full fixed inset-0'></div>

      <div className='w-full max-w-md z-20 flex flex-col gap-6'>
        <Navbar />

        <SearchForm
          handleFetch={handleFetch}
          steamId={steamId}
          setSteamId={setSteamId}
          loading={loading}
        />

        <ErrorAlert error={error} />

        <ResultsList
          hasSearched={hasSearched}
          loading={loading}
          error={error}
          games={games}
          maxPlaytime={maxPlaytime}
        />

        <EmptyState hasSearched={hasSearched} loading={loading} />
      </div>
    </div>
  );
};

export default App;
