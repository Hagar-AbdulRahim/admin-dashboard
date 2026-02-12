import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import UsersList from './components/UsersList';
import AddUser from './components/AddUser';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [users, setUsers] = useState([
    { id: 1, name: 'Admin User', email: 'admin@example.com' },
    { id: 2, name: 'John Doe', email: 'john@example.com' },
    { id: 3, name: 'Jane Smith', email: 'jane@example.com' },
  ]);

  const handleAddUser = (newUser) => {
    setUsers([
      ...users,
      {
        id: users.length + 1,
        name: newUser.name,
        email: newUser.email,
      },
    ]);
    setCurrentView('users');
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <div className='flex h-screen bg-slate-50 text-slate-900 font-sans' dir='ltr'>
      {/* Sidebar - Desktop */}
      <div className='hidden lg:flex h-full'>
        <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      </div>

      {/* Main Content Area */}
      <div className='flex-1 flex flex-col min-w-0 overflow-hidden'>
        <Header currentView={currentView} setCurrentView={setCurrentView} />

        <main className='flex-1 overflow-y-auto px-4 py-8 lg:px-10 lg:py-10 scroll-smooth'>
          <div className='max-w-[1600px] mx-auto'>
            {currentView === 'dashboard' && <Dashboard />}
            {currentView === 'users' && (
              <UsersList
                users={users}
                onDeleteUser={handleDeleteUser}
                setCurrentView={setCurrentView}
              />
            )}
            {currentView === 'add-user' && (
              <AddUser
                onAddUser={handleAddUser}
                setCurrentView={setCurrentView}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
