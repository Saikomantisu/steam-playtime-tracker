// Components
import { Gamepad2 } from 'lucide-react';

const Navbar = () => {
  return (
    <header className='text-center space-y-4 mb-4'>
      <div className='inline-block p-3 border-2 border-dashed border-slate-700 rounded-full mb-2'>
        <Gamepad2 className='w-8 h-8 text-cyan-400' />
      </div>
      <h1 className='font-pixel text-2xl md:text-3xl leading-snug text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-600 drop-shadow-sm'>
        STEAM TRACKER
      </h1>
      <p className='font-retro text-xl text-slate-400'>Enter ID64 to initialize...</p>
    </header>
  );
};

export default Navbar;
