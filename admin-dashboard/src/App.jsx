import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import UsersList from './components/UsersList';
import AddUser from './components/AddUser';
import Login from './components/Login';

const BASE_URL = 'https://ranked-resort-required-provincial.trycloudflare.com';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [editingUser, setEditingUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(savedUser);
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchUsers();
    }
  }, [isAuthenticated]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}/users`, {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      } else if (response.status === 401) {
        // If unauthorized, clear session
        handleLogout();
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (name) => {
    setCurrentUser(name);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', name);
  };

  const handleLogout = async () => {
    try {
      await fetch(`${BASE_URL}/auth/logout`, { credentials: 'include' });
    } catch (error) {
      console.error('Logout error:', error);
    }
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const handleAddUser = async (newUser) => {
    try {
      // For now, using the users endpoint for creation if we had one, 
      // or we can just update local state if backend creation is handled elsewhere.
      // But let's try to call a creation endpoint.
      const response = await fetch(`${BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstname: newUser.name.split(' ')[0],
          lastname: newUser.name.split(' ').slice(1).join(' '),
          email: newUser.email,
          password: newUser.password,
          account_type: 'customer', // Default for now
          cityOrCities: ['cairo'], // Placeholder as backend requires it
          address: newUser.address
        }),
        credentials: 'include'
      });

      if (response.ok) {
        fetchUsers();
        setCurrentView('users');
      } else {
        const err = await response.json();
        alert(err.msg || 'Failed to create user');
      }
    } catch (error) {
      console.error('Add user error:', error);
    }
  };

  const handleEditUser = async (updatedUser) => {
    try {
      const response = await fetch(`${BASE_URL}/users/${updatedUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedUser),
        credentials: 'include'
      });

      if (response.ok) {
        fetchUsers();
        setEditingUser(null);
        setCurrentView('users');
      } else {
        alert('Failed to update user');
      }
    } catch (error) {
      console.error('Edit user error:', error);
    }
  };

  const handleStartEdit = (user) => {
    setEditingUser(user);
    setCurrentView('add-user');
  };

  const handleDeleteUser = async (id) => {
    try {
      const response = await fetch(`${BASE_URL}/users/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });

      if (response.ok) {
        setUsers(users.filter((user) => user.id !== id));
      } else {
        alert('Failed to delete user');
      }
    } catch (error) {
      console.error('Delete user error:', error);
    }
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
