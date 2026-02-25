import React from 'react';
import { Menu, Settings } from 'lucide-react';

const Header = ({ onMenuClick }) => {
  return (
    <header className='h-20 bg-white/40 backdrop-blur-xl border-b border-gray-100 px-8 flex items-center justify-between sticky top-0 z-20 shadow-sm'>
      <div className='flex items-center gap-4 lg:hidden'>
        <button
          onClick={onMenuClick}
          className='p-2 hover:bg-gray-100 rounded-xl text-homefix-primary transition-all'
        >
          <Menu className='w-6 h-6' />
        </button>
      </div>

      <div className='flex-1'>
      </div>

      <div className='flex items-center gap-8'>
        <button className='text-homefix-primary/30 relative'>
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6981 21.5547 10.4458 21.3031 10.27 21" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-homefix-alert text-[10px] text-white font-bold rounded-full border-2 border-white flex items-center justify-center">2</span>
        </button>

        <div className='flex items-center gap-4 pl-8 border-l border-gray-100 cursor-pointer'>
          <div className='text-right hidden sm:block'>
            <p className='text-sm font-black text-homefix-primary/80'>homefix</p>
          </div>
          <div className='w-11 h-11 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center overflow-hidden shadow-sm'>
            <svg className="w-6 h-6 text-homefix-primary/30" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
