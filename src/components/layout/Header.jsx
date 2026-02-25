import React, { useState } from 'react';
import { Menu, Settings, X, Bell } from 'lucide-react';

const Header = ({ onMenuClick }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'New user registered: Ahmed Ali', time: '2 mins ago' },
    { id: 2, text: 'Category "Mechanical" updated', time: '1 hour ago' },
    { id: 3, text: 'System backup completed successfully', time: '3 hours ago' },
  ]);

  const removeNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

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
        {/* Notifications */}
        <div className='relative'>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className='text-homefix-primary/30 relative hover:text-homefix-primary transition-colors'
          >
            <Bell className="w-6 h-6" />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-homefix-alert text-[10px] text-white font-bold rounded-full border-2 border-white flex items-center justify-center animate-pulse">
                {notifications.length}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <>
              <div
                className='fixed inset-0 z-10'
                onClick={() => setShowNotifications(false)}
              ></div>
              <div className='absolute right-0 mt-4 w-80 bg-white border border-homefix-border rounded-2xl shadow-premium z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200'>
                <div className='p-4 border-b border-gray-50 flex items-center justify-between bg-gray-50/50'>
                  <h3 className='font-black text-homefix-primary text-xs uppercase tracking-widest'>Notifications</h3>
                  <span className='text-[10px] bg-homefix-primary/10 text-homefix-primary px-2 py-0.5 rounded-full font-bold'>{notifications.length} New</span>
                </div>
                <div className='max-h-96 overflow-y-auto'>
                  {notifications.length > 0 ? (
                    notifications.map(notif => (
                      <div key={notif.id} className='p-4 border-b border-gray-50 flex items-start gap-3 hover:bg-gray-50 transition-colors group'>
                        <div className='w-2 h-2 mt-1.5 rounded-full bg-homefix-primary flex-shrink-0'></div>
                        <div className='flex-1'>
                          <p className='text-xs text-homefix-text font-bold leading-relaxed'>{notif.text}</p>
                          <p className='text-[10px] text-gray-400 mt-1'>{notif.time}</p>
                        </div>
                        <button
                          onClick={() => removeNotification(notif.id)}
                          className='p-1 hover:bg-red-50 text-gray-300 hover:text-homefix-alert rounded-lg transition-all'
                        >
                          <X className='w-3 h-3' />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className='p-8 text-center'>
                      <p className='text-xs text-gray-400 font-bold uppercase tracking-widest'>No notifications</p>
                    </div>
                  )}
                </div>
                {notifications.length > 0 && (
                  <button
                    onClick={() => setNotifications([])}
                    className='w-full p-3 text-[10px] font-black text-homefix-primary/50 hover:text-homefix-primary hover:bg-gray-50 uppercase tracking-widest transition-colors'
                  >
                    Clear All
                  </button>
                )}
              </div>
            </>
          )}
        </div>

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
