import React from 'react';
import { Users, Plus, LogOut, LayoutDashboard, Settings, UserCircle } from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', label: 'User List', icon: Users },
    { id: 'add-user', label: 'New User', icon: Plus },
  ];

  return (
    <div className='w-72 bg-dark text-slate-300 flex flex-col h-full border-r border-slate-800 transition-all-300'>
      {/* Brand / Logo Section */}
      <div className='p-8'>
        <div className='flex items-center gap-3'>
          <div className='w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 rotate-3'>
            <Settings className='w-6 h-6 text-white' />
          </div>
          <span className='text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent'>
            AdminPro
          </span>
        </div>
      </div>

      {/* Navigation Section */}
      <nav className='flex-1 px-4 space-y-1.5'>
        <p className='px-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4'>
          Main Menu
        </p>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl transition-all-300 group ${
                isActive
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-primary'}`} />
              <span className='font-medium'>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User / Profile Section */}
      <div className='p-4 border-t border-slate-800'>
        <div className='flex items-center gap-3 p-3 bg-slate-900/50 rounded-2xl mb-4'>
          <div className='w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700'>
            <UserCircle className='w-6 h-6 text-slate-400' />
          </div>
          <div className='flex-1 min-w-0'>
            <p className='text-sm font-semibold text-white truncate text-left'>Administrator</p>
            <p className='text-xs text-slate-500 truncate text-left'>admin@petra.com</p>
          </div>
        </div>

        <button className='w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 transition-all-300 group'>
          <LogOut className='w-5 h-5 group-hover:-translate-x-0.5 transition-transform' />
          <span className='font-medium'>Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
