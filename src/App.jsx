import React, { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';
import UsersList from './components/users/UsersList';
import AddUser from './components/users/AddUser';
import Login from './components/auth/Login';
import CategoriesList from './components/categories/CategoriesList';
import AddCategory from './components/categories/AddCategory';
import SubcategoriesList from './components/categories/SubcategoriesList';
import AddSubcategory from './components/categories/AddSubcategory';

const BASE_URL = 'https://nonexponential-repulsively-kip.ngrok-free.dev';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Changed to true for temporary testing
  const [currentUser, setCurrentUser] = useState('Admin'); // Default user for testing
  const [currentView, setCurrentView] = useState('dashboard');
  const [editingUser, setEditingUser] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingSubcategory, setEditingSubcategory] = useState(null);

  // Users State
  const [users, setUsers] = useState([
    { id: 1, firstName: 'Kerolos', lastName: 'Admin', email: 'kerolos@homefix.com', contactNumber: '+201234567890', status: true, address: 'Cairo, Egypt', role: 'admin' },
    { id: 2, firstName: 'Youssef', lastName: 'Manager', email: 'youssef@homefix.com', contactNumber: '+201112223333', status: true, address: 'Alexandria, Egypt', role: 'admin' }
  ]);

  // Categories & Subcategories State
  const [categories, setCategories] = useState([
    { id: 1, name: 'Plumbing', color: '#EF4444', status: true, image: '', description: 'Water and pipe systems' },
    { id: 2, name: 'Electrical', color: '#F59E0B', status: true, image: '', description: 'Wiring and power' }
  ]);

  const [subcategories, setSubcategories] = useState([
    { id: 1, categoryId: 1, name: 'Leak Repair', status: true, description: 'Fixing leaky pipes' },
    { id: 2, categoryId: 2, name: 'Fixture Install', status: true, description: 'Installing lights' }
  ]);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  /* 
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(savedUser);
      setIsAuthenticated(true);
    }
  }, []);
  */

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

  // User Handlers
  const handleAddUser = (newUser) => {
    setUsers([...users, { ...newUser, id: users.length + 1, status: newUser.status ?? true }]);
    setCurrentView('users');
  };

  const handleEditUser = (updatedUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? { ...u, ...updatedUser } : u));
    setEditingUser(null);
    setCurrentView('users');
  };

  // Category Handlers
  const handleAddCategory = (newCat) => {
    if (editingCategory) {
      setCategories(categories.map(c => c.id === editingCategory.id ? { ...c, ...newCat } : c));
      setEditingCategory(null);
    } else {
      setCategories([...categories, { ...newCat, id: Date.now() }]);
    }
    setCurrentView('categories');
  };

  const handleDeleteCategory = (id) => setCategories(categories.filter(c => c.id !== id));

  const handleToggleCategoryStatus = (id) => {
    setCategories(categories.map(c => c.id === id ? { ...c, status: !c.status } : c));
  };

  // Subcategory Handlers
  const handleAddSubcategory = (newSub) => {
    if (editingSubcategory) {
      setSubcategories(subcategories.map(s => s.id === editingSubcategory.id ? { ...s, ...newSub } : s));
      setEditingSubcategory(null);
    } else {
      setSubcategories([...subcategories, { ...newSub, id: Date.now() }]);
    }
    setCurrentView('subcategories');
  };

  const handleDeleteSubcategory = (id) => setSubcategories(subcategories.filter(s => s.id !== id));

  const handleToggleSubStatus = (id) => {
    setSubcategories(subcategories.map(s => s.id === id ? { ...s, status: !s.status } : s));
  };

  if (!isAuthenticated) return <Login onLogin={handleLogin} />;

  return (
    <div className='flex h-screen bg-homefix-bg text-homefix-text font-sans relative overflow-hidden' dir='ltr'>
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className='fixed inset-0 bg-black/50 z-20 lg:hidden'
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar - Desktop & Mobile Drawer */}
      <div className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out z-30 h-full`}>
        <Sidebar
          currentView={currentView}
          setCurrentView={(view) => {
            setEditingUser(null);
            setEditingCategory(null);
            setEditingSubcategory(null);
            setCurrentView(view);
            setIsSidebarOpen(false); // Close sidebar on mobile after clicking
          }}
          userName={currentUser}
          onLogout={handleLogout}
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />
      </div>

      <div className='flex-1 flex flex-col min-w-0 overflow-hidden'>
        <Header
          currentView={currentView}
          setCurrentView={setCurrentView}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className='flex-1 overflow-y-auto px-4 py-6 lg:px-8 lg:py-8 scroll-smooth'>
          <div className='max-w-[1400px] mx-auto'>
            {currentView === 'dashboard' && <Dashboard />}

            {currentView === 'users' && (
              <UsersList users={users} onDeleteUser={(id) => setUsers(users.filter(u => u.id !== id))} onEditUser={(u) => { setEditingUser(u); setCurrentView('add-user'); }} setCurrentView={setCurrentView} setUsers={setUsers} />
            )}

            {currentView === 'add-user' && (
              <AddUser onAddUser={editingUser ? handleEditUser : handleAddUser} setCurrentView={setCurrentView} initialData={editingUser} />
            )}

            {currentView === 'categories' && (
              <CategoriesList categories={categories} subcategories={subcategories} onDeleteCategory={handleDeleteCategory} onEditCategory={(c) => { setEditingCategory(c); setCurrentView('add-category'); }} onToggleStatus={handleToggleCategoryStatus} setCurrentView={setCurrentView} setCategories={setCategories} />
            )}

            {currentView === 'add-category' && (
              <AddCategory onAddCategory={handleAddCategory} initialData={editingCategory} setCurrentView={setCurrentView} />
            )}

            {currentView === 'subcategories' && (
              <SubcategoriesList subcategories={subcategories} categories={categories} onDeleteSubcategory={handleDeleteSubcategory} onEditSubcategory={(s) => { setEditingSubcategory(s); setCurrentView('add-subcategory'); }} onToggleStatus={handleToggleSubStatus} setCurrentView={setCurrentView} setSubcategories={setSubcategories} />
            )}

            {currentView === 'add-subcategory' && (
              <AddSubcategory onAddSubcategory={handleAddSubcategory} categories={categories} initialData={editingSubcategory} setCurrentView={setCurrentView} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
