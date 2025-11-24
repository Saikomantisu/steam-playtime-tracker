// Components
import { AlertCircle } from 'lucide-react';

const ErrorAlert = ({ error }) => {
  return (
    <>
      {error && (
        <div className='bg-red-950/30 border border-red-900/50 p-4 flex items-center gap-3 animate-in fade-in slide-in-from-top-2'>
          <AlertCircle className='w-6 h-6 text-red-500 hrink-0' />
          <div>
            <h3 className='font-pixel text-xs text-red-400 mb-1'>SYSTEM ERROR</h3>
            <p className='font-retro text-lg text-red-200'>{error}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default ErrorAlert;
