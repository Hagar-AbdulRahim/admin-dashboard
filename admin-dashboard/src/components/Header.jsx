import React from 'react';
import { Plus, Search, Bell, Menu } from 'lucide-react';

const Header = ({ currentView, setCurrentView }) => {
  const getTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Overview';
      case 'users':
        return 'User Management';
      case 'add-user':
        return 'Create Account';
      default:
        return 'Dashboard';
    }
  };

  return (
    <header className='h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10 transition-all-300'>
      <div className='flex items-center gap-8'>
        <button className='p-2 hover:bg-slate-100 rounded-lg lg:hidden'>
          <Menu className='w-6 h-6 text-slate-600' />
        </button>

        <div>
          <h1 className='text-xl font-bold text-slate-900'>{getTitle()}</h1>
          <p className='text-xs text-slate-500 font-medium'>Petra Admin Dashboard</p>
        </div>
      </div>

      <div className='flex items-center gap-6'>
        {/* Search Bar - Desktop */}
        <div className='hidden md:flex items-center gap-3 bg-slate-100 px-4 py-2.5 rounded-xl border border-transparent focus-within:border-primary/20 focus-within:bg-white transition-all-300 w-64 group'>
          <Search className='w-4 h-4 text-slate-400 group-focus-within:text-primary' />
          <input
            type="text"
            placeholder="Search anything..."
            className="bg-transparent border-none outline-none text-sm text-slate-600 placeholder:text-slate-400 w-full"
          />
        </div>

        <div className='flex items-center gap-3 border-l border-slate-200 pl-6'>
          <button className='relative p-2.5 text-slate-500 hover:text-primary hover:bg-primary/5 rounded-xl transition-all-300 group'>
            <Bell className='w-5 h-5' />
            <span className='absolute top-2 right-2.5 w-2 h-2 bg-rose-500 border-2 border-white rounded-full'></span>
          </button>

          {currentView === 'users' && (
            <button
              onClick={() => setCurrentView('add-user')}
              className='flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl font-semibold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all-300'
            >
              <Plus className='w-4 h-4' />
              <span className='hidden sm:inline text-sm'>Add User</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
