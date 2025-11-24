// Components
import { Loader2 } from 'lucide-react';

const SearchForm = ({ handleFetch, steamId, setSteamId, loading }) => {
  return (
    <form
      onSubmit={handleFetch}
      className='bg-[#0f172a] border-2 border-slate-700 p-1 retro-shadow'
    >
      <div className='flex flex-col sm:flex-row gap-2 bg-[#050b14] p-4 border border-slate-800 input-shadow transition-all'>
        <div className='flex-1 relative group'>
          <label className='font-pixel text-[10px] text-cyan-600 absolute -top-2 left-2 bg-[#050b14] px-1'>
            STEAM_ID64
          </label>

          <input
            type='text'
            value={steamId}
            onChange={(e) => setSteamId(e.target.value)}
            placeholder='7656119800...'
            className='w-full bg-transparent font-retro text-2xl text-cyan-300 placeholder-slate-700 outline-none py-1'
          />
        </div>

        <button
          type='submit'
          disabled={loading}
          className='bg-cyan-700 hover:bg-cyan-600 disabled:bg-slate-800 disabled:cursor-not-allowed text-white font-pixel text-xs px-4 py-3 sm:py-0 uppercase tracking-wider transition-colors flex items-center justify-center gap-2 border-2 border-transparent hover:border-cyan-300'
        >
          {loading ? <Loader2 className='w-4 h-4 animate-spin' /> : 'FETCH'}
        </button>
      </div>
    </form>
  );
};

export default SearchForm;
