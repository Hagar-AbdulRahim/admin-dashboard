import React, { useState } from 'react';
import { Users, Plus, LogOut, LayoutDashboard, UserCircle, ChevronDown, ChevronRight } from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView, userName, onLogout }) => {
  const [usersOpen, setUsersOpen] = useState(true);

  return (
    <div className='w-72 bg-white text-homefix-text flex flex-col h-full border-r border-homefix-accent/10 transition-all-500 shadow-xl shadow-homefix-accent/5 shrink-0 z-10'>
      {/* User / Profile Section - Shining & Bright */}
      <div className='p-8 border-b border-homefix-secondary bg-gradient-to-br from-white via-white to-homefix-accent/5'>
        <div className='flex items-center gap-4 group cursor-pointer'>
          <div className='w-14 h-14 rounded-2xl bg-gradient-to-tr from-homefix-primary to-homefix-accent flex items-center justify-center border-2 border-white shadow-shining group-hover:scale-105 transition-transform duration-500'>
            <UserCircle className='w-8 h-8 text-white' />
          </div>
          <div className='flex-1 min-w-0'>
            <p className='text-sm font-black text-homefix-primary truncate text-left uppercase tracking-tight'>{userName || 'Administrator'}</p>
            <div className='flex items-center gap-1.5 mt-0.5'>
              <div className='w-1.5 h-1.5 rounded-full bg-homefix-success animate-pulse'></div>
              <p className='text-[10px] text-homefix-accent font-black truncate text-left uppercase tracking-widest'>Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <nav className='flex-1 px-5 py-8 space-y-3 overflow-y-auto custom-scrollbar active:none'>
        {/* Dashboard Link */}
        <button
          onClick={() => setCurrentView('dashboard')}
          className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-500 group border-2 ${currentView === 'dashboard'
            ? 'bg-gradient-to-r from-homefix-primary to-homefix-accent border-transparent text-white shadow-shining'
            : 'bg-transparent border-transparent hover:border-homefix-primary/20 hover:bg-homefix-bg hover:text-homefix-primary'
            }`}
        >
          <LayoutDashboard className={`w-5 h-5 transition-transform group-hover:rotate-12 ${currentView === 'dashboard' ? 'text-white' : 'text-homefix-accent group-hover:text-homefix-primary'}`} />
          <span className='font-bold tracking-tight'>Dashboard</span>
        </button>

        {/* Users Group */}
        <div className='space-y-2'>
          <button
            onClick={() => setUsersOpen(!usersOpen)}
            className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-500 border-2 border-transparent hover:border-homefix-primary/20 hover:bg-homefix-bg group`}
          >
            <div className='flex items-center gap-4'>
              <Users className='w-5 h-5 text-homefix-accent group-hover:text-homefix-primary transition-colors' />
              <span className='font-bold tracking-tight'>User Control</span>
            </div>
            {usersOpen ? <ChevronDown className='w-4 h-4 text-homefix-accent' /> : <ChevronRight className='w-4 h-4 text-homefix-accent' />}
          </button>

          {usersOpen && (
            <div className='ml-10 space-y-2 animate-in fade-in slide-in-from-top-4 duration-500'>
              <button
                onClick={() => setCurrentView('users')}
                className={`w-full flex items-center gap-4 px-4 py-2.5 text-sm rounded-xl transition-all duration-500 border-l-4 ${currentView === 'users'
                  ? 'border-homefix-primary text-white bg-gradient-to-r from-homefix-primary to-homefix-accent shadow-md font-black italic'
                  : 'border-transparent text-homefix-text/40 hover:text-homefix-primary hover:border-homefix-primary/20 hover:bg-homefix-bg'
                  }`}
              >
                <span>View All Users</span>
              </button>
              <button
                onClick={() => setCurrentView('add-user')}
                className={`w-full flex items-center gap-4 px-4 py-2.5 text-sm rounded-xl transition-all duration-500 border-l-4 ${currentView === 'add-user'
                  ? 'border-homefix-primary text-white bg-gradient-to-r from-homefix-primary to-homefix-accent shadow-md font-black italic'
                  : 'border-transparent text-homefix-text/40 hover:text-homefix-primary hover:border-homefix-primary/20 hover:bg-homefix-bg'
                  }`}
              >
                <span>Registration</span>
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Logout - Smooth & Clear */}
      <div className='p-6 border-t border-homefix-secondary bg-homefix-bg/30 mt-auto'>
        <button
          onClick={onLogout}
          className='w-full flex items-center justify-center gap-3 px-5 py-4 rounded-2xl text-homefix-text/40 hover:bg-homefix-alert/10 hover:text-homefix-alert border-2 border-transparent hover:border-homefix-alert/20 transition-all duration-500 group'
        >
          <LogOut className='w-5 h-5 group-hover:-translate-x-1 transition-transform' />
          <span className='font-black tracking-widest text-[11px] uppercase'>Secure Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
