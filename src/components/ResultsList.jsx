// Components
import { Trophy, Clock } from 'lucide-react';

const ResultsList = ({ hasSearched, loading, error, games, maxPlaytime }) => {
  const formatTime = (minutes) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hrs}h ${mins}m`;
  };

  return (
    <>
      {hasSearched && !loading && !error && (
        <div className='space-y-4 animate-in fade-in duration-500'>
          <div className='flex justify-between items-end border-b-2 border-slate-800 pb-2'>
            <span className='font-pixel text-xs text-slate-500'>RESULTS_FOUND: {games.length}</span>
            <span className='font-retro text-lg text-slate-400 flex items-center gap-2'>
              <span className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></span> LIVE
            </span>
          </div>

          <div className='space-y-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar'>
            {games.map((game, index) => {
              const percentage = Math.round((game.playtime_forever / maxPlaytime) * 100);

              return (
                <div
                  key={game.appid}
                  className='group bg-[#0f172a] border border-slate-800 hover:border-cyan-500/50 p-3 transition-all relative overflow-hidden'
                >
                  <div
                    className='absolute top-0 left-0 h-full bg-cyan-900/10 transition-all duration-1000 ease-out'
                    style={{ width: `${percentage}%` }}
                  ></div>

                  <div className='relative z-10 flex justify-between items-start gap-4'>
                    <div className='flex-1'>
                      <h3 className='font-bold text-slate-200 font-sans tracking-wide text-sm md:text-base group-hover:text-cyan-300 transition-colors'>
                        {game.name}
                      </h3>

                      {index < 3 && (
                        <div className='mt-2 w-full h-2 bg-slate-800 rounded-none overflow-hidden border border-slate-700'>
                          <div
                            className={`h-full ${
                              index === 0
                                ? 'bg-yellow-500'
                                : index === 1
                                ? 'bg-slate-400'
                                : 'bg-orange-700'
                            }`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      )}
                    </div>

                    <div className='text-right flex flex-col items-end min-w-[80px]'>
                      <span className='font-retro text-xl text-green-400 flex items-center gap-1'>
                        {index === 0 && <Trophy className='w-3 h-3 text-yellow-500' />}
                        {formatTime(game.playtime_forever)}
                      </span>
                      <span className='text-[10px] uppercase text-slate-600 font-bold tracking-widest flex items-center gap-1'>
                        <Clock className='w-3 h-3' /> TOTAL
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default ResultsList;
