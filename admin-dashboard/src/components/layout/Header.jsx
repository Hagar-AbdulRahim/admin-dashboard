import React from 'react';
import { Plus, Menu, Settings } from 'lucide-react';

const Header = ({ currentView, setCurrentView, onMenuClick }) => {
  const getTitle = () => {
    switch (currentView) {
      case 'dashboard':
        return 'Overview';
      case 'users':
        return 'User Management';
      case 'add-user':
        return 'Create Account';
      case 'categories':
        return 'Category List';
      case 'add-category':
        return 'New Category';
      case 'subcategories':
        return 'Sub-Category List';
      case 'add-subcategory':
        return 'New Sub-Category';
      default:
        return 'Dashboard';
    }
  };

  return (
    <header className='h-16 bg-homefix-bg border-b border-homefix-secondary px-6 flex items-center justify-between sticky top-0 z-10 transition-all-300 shadow-sm'>
      <div className='flex items-center gap-6'>
        <button
          onClick={onMenuClick}
          className='p-1.5 hover:bg-homefix-secondary rounded-lg lg:hidden text-homefix-text'
        >
          <Menu className='w-5 h-5' />
        </button>

        {/* Project Logo & Name */}
        <div className='flex items-center gap-2 pr-6 border-r border-homefix-secondary hidden md:flex'>
          <div className='w-8 h-8 rounded-lg bg-homefix-primary flex items-center justify-center shadow-lg shadow-homefix-primary/20'>
            <Settings className='w-5 h-5 text-white' />
          </div>
          <span className='text-lg font-black text-homefix-primary tracking-tight'>
            HomeFix <span className='text-homefix-accent'>Project</span>
          </span>
        </div>

        <div>
          <h1 className='text-md font-bold text-homefix-text'>{getTitle()}</h1>
        </div>
      </div>

      <div className='flex items-center gap-3'>
        {currentView === 'users' && (
          <button
            onClick={() => setCurrentView('add-user')}
            className='flex items-center gap-2 px-4 py-2 bg-homefix-primary text-white rounded-lg font-bold shadow-lg shadow-homefix-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all-300'
          >
            <Plus className='w-3.5 h-3.5' />
            <span className='text-xs'>Add User</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
