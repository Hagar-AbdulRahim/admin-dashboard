import React, { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';
import UsersList from './components/users/UsersList';
import AddUser from './components/users/AddUser';
import Login from './components/auth/Login';

const BASE_URL = 'https://nonexponential-repulsively-kip.ngrok-free.dev';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [editingUser, setEditingUser] = useState(null);

  // Defined static users with new structure
  const [users, setUsers] = useState([
    {
      id: 1,
      firstName: 'Kerolos',
      lastName: 'Admin',
      email: 'kerolos@homefix.com',
      contactNumber: '+20 123 456 7890',
      status: true,
      address: 'Cairo, Egypt',
      role: 'admin'
    },
    {
      id: 2,
      firstName: 'Youssef',
      lastName: 'Manager',
      email: 'youssef@homefix.com',
      contactNumber: '+20 111 222 3333',
      status: true,
      address: 'Alexandria, Egypt',
      role: 'admin'
    },
    {
      id: 3,
      firstName: 'Mazen',
      lastName: 'Tech',
      email: 'mazen@homefix.com',
      contactNumber: '+20 155 666 7777',
      status: true,
      address: 'Giza, Egypt',
      role: 'admin'
    },
    {
      id: 4,
      firstName: 'Nourhan',
      lastName: 'Design',
      email: 'nourhan@homefix.com',
      contactNumber: '+20 100 888 9999',
      status: true,
      address: 'Cairo, Egypt',
      role: 'admin'
    },
    {
      id: 5,
      firstName: 'Hagar',
      lastName: 'Dev',
      email: 'hagar@homefix.com',
      contactNumber: '+20 122 444 5555',
      status: true,
      address: 'Mansoura, Egypt',
      role: 'admin'
    }
  ]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(savedUser);
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (name) => {
    setCurrentUser(name);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', name);
  };

  const handleLogout = async () => {
    try {
      await fetch(`${BASE_URL}/auth/logout`, {
        credentials: 'include',
        headers: { 'ngrok-skip-browser-warning': 'true' }
      });
    } catch (error) {
      console.error('Logout error:', error);
    }
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const handleAddUser = (newUser) => {
    const userToAdd = {
      ...newUser,
      id: users.length + 1,
      status: newUser.status !== undefined ? newUser.status : true,
    };
    setUsers([...users, userToAdd]);
    setCurrentView('users');
  };

  const handleEditUser = (updatedUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? { ...u, ...updatedUser } : u));
    setEditingUser(null);
    setCurrentView('users');
  };

  const handleStartEdit = (user) => {
    setEditingUser(user);
    setCurrentView('add-user');
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className='flex h-screen bg-homefix-secondary text-homefix-text font-sans' dir='ltr'>
      {/* Sidebar - Desktop */}
      <div className='hidden lg:flex h-full'>
        <Sidebar
          currentView={currentView}
          setCurrentView={(view) => {
            if (view !== 'add-user') setEditingUser(null);
            setCurrentView(view);
          }}
          userName={currentUser}
          onLogout={handleLogout}
        />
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
                onEditUser={handleStartEdit}
                setCurrentView={setCurrentView}
              />
            )}
            {currentView === 'add-user' && (
              <AddUser
                onAddUser={editingUser ? handleEditUser : handleAddUser}
                setCurrentView={(view) => {
                  setEditingUser(null);
                  setCurrentView(view);
                }}
                initialData={editingUser}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
