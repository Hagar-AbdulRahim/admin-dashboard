import React from 'react';
import { Plus, Menu, Settings } from 'lucide-react';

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
    <header className='h-20 bg-homefix-bg border-b border-homefix-secondary px-8 flex items-center justify-between sticky top-0 z-10 transition-all-300 shadow-sm'>
      <div className='flex items-center gap-8'>
        <button className='p-2 hover:bg-homefix-secondary rounded-lg lg:hidden text-homefix-text'>
          <Menu className='w-6 h-6' />
        </button>

        {/* Project Logo & Name */}
        <div className='flex items-center gap-3 pr-8 mr-0 border-r border-homefix-secondary hidden md:flex'>
          <div className='w-10 h-10 rounded-xl bg-homefix-primary flex items-center justify-center shadow-lg shadow-homefix-primary/20'>
            <Settings className='w-6 h-6 text-white' />
          </div>
          <span className='text-xl font-black text-homefix-primary tracking-tight'>
            HomeFix <span className='text-homefix-accent'>Project</span>
          </span>
        </div>

        <div>
          <h1 className='text-lg font-bold text-homefix-text'>{getTitle()}</h1>
        </div>
      </div>

      <div className='flex items-center gap-4'>
        {currentView === 'users' && (
          <button
            onClick={() => setCurrentView('add-user')}
            className='flex items-center gap-2 px-5 py-2.5 bg-homefix-primary text-white rounded-xl font-bold shadow-lg shadow-homefix-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all-300'
          >
            <Plus className='w-4 h-4' />
            <span className='text-sm'>Add User</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
