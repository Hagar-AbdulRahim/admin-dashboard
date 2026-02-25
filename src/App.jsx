import { useState, useEffect } from 'react';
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

import ServicesList from './components/services/ServicesList';
import AddService from './components/services/AddService';

import Toast from './components/common/Toast';

const BASE_URL = 'http://localhost:3000';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');
  const [editingUser, setEditingUser] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingSubcategory, setEditingSubcategory] = useState(null);
  const [editingService, setEditingService] = useState(null);

  // Notification State
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${BASE_URL}/category`, {
        credentials: 'include',
        headers: { 'ngrok-skip-browser-warning': 'true' }
      });
      const data = await response.json();
      if (data.data && Array.isArray(data.data)) {
        const mapped = data.data.map(c => ({
          id: c.category_id,
          name: c.name,
          color: c.color || '#1E3A8A',
          status: c.status === 'active',
          image: c.image || '',
          description: c.description || ''
        }));
        setCategories(mapped);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchSubcategories = async () => {
    try {
      const response = await fetch(`${BASE_URL}/subcategory`, {
        credentials: 'include',
        headers: { 'ngrok-skip-browser-warning': 'true' }
      });
      const data = await response.json();
      if (data.data && Array.isArray(data.data)) {
        const mapped = data.data.map(s => ({
          id: s.sub_category_id,
          categoryId: s.category_id,
          name: s.name,
          status: s.status === 'active',
          description: s.description || ''
        }));
        setSubcategories(mapped);
      }
    } catch (error) {
      console.error('Error fetching subcategories:', error);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchCategories();
      fetchSubcategories();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch(`${BASE_URL}/auth/check`, {
          credentials: 'include',
          headers: { 'ngrok-skip-browser-warning': 'true' }
        });
        
        if (response.ok) {
          const data = await response.json();
          if (data.id || data.user_id) {
            setIsAuthenticated(true);
            setCurrentUser(data.email || 'Admin');
            localStorage.setItem('currentUser', data.email || 'Admin');
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      }
    };
    
    checkAuth();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      (async () => {
        try {
          const response = await fetch(`${BASE_URL}/user/`, {
            credentials: 'include',
          });

          if (!response.ok) {
            const text = await response.text();
            console.error(`Fetch failed with status ${response.status}:`, text);
            return;
          }

          const data = await response.json().then(data => Array.isArray(data.data) ? data.data : [data.data]);

          if (Array.isArray(data)) {
            const mappedUsers = data.map(u => ({
              id: u.user_id,
              firstName: u.first_name || '',
              lastName: u.last_name || '',
              email: u.email || '',
              address: u.address || '',
              account_type: u.account_type || 'user',
              status: u.status !== undefined ? u.status : (u.isActive !== undefined ? u.isActive : true),
              contact_number: u.contact_number || '-'
            }));
            setUsers(mappedUsers);
          }
        } catch (error) {
          console.error('Error fetching users:', error);
        }
      })();
    }
  }, [isAuthenticated]);

  const handleLogin = (name) => {
    setCurrentUser(name);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', name);
    showToast(`Welcome back, ${name}!`);
  };

  const handleLogout = async () => {
    try {
      await fetch(`${BASE_URL}/auth/logout`, {
        credentials: 'include',
      });
      showToast('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
    }
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const handleAddUser = async (newUser) => {
    try {
      const response = await fetch(`${BASE_URL}/user/`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({
          firstname: newUser.firstName,
          lastname: newUser.lastName,
          email: newUser.email,
          password: newUser.password,
          account_type: newUser.account_type,
          address: newUser.address,
          contact_number: newUser.contact_number,
          cityOrCities: ["Cairo"]
        })
      });

      const data = await response.json();
      if (response.ok) {
        (async () => {
          try {
            const response = await fetch(`${BASE_URL}/user/`, {
              credentials: 'include',
            });

            if (!response.ok) {
              const text = await response.text();
              console.error(`Fetch failed with status ${response.status}:`, text);
              return;
            }

            const data = await response.json().then(data => data.data);

            if (Array.isArray(data)) {
              const mappedUsers = data.map(u => ({
                id: u.user_id,
                firstName: u.first_name || '',
                lastName: u.last_name || '',
                email: u.email || '',
                address: u.address || '',
                account_type: u.account_type || 'user',
                status: u.status !== undefined ? u.status : (u.isActive !== undefined ? u.isActive : true),
                contact_number: u.contact_number || '-'
              }));
              setUsers(mappedUsers);
            }
          } catch (error) {
            console.error('Error fetching users:', error);
          }
        })();
        setCurrentView('users');
        showToast('User added successfully');
      } else {
        showToast(data.msg || 'Failed to add user', 'error');
      }
    } catch (error) {
      console.error('Error adding user:', error);
      showToast('Network error while adding user', 'error');
    }
  };

  const handleToggleUserStatus = (id) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: !u.status } : u));
    showToast('User status updated');
  };

  const handleEditUser = (updatedUser) => {
    setUsers(users.map(u => u.id === updatedUser.id ? { ...u, ...updatedUser } : u));
    setEditingUser(null);
    setCurrentView('users');
    showToast('User updated successfully');
  };

  const handleDeleteUser = (id) => {
    setUsers(users.filter(u => u.id !== id));
    showToast('User deleted successfully');
  };

  const handleAddCategory = async (newCat) => {
    try {
      const response = await fetch(`${BASE_URL}/category`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        },
        body: JSON.stringify({
          name: newCat.name,
          color: newCat.color || '#1E3A8A',
          status: newCat.status ? 'active' : 'in_active',
          image: newCat.image || '',
          description: newCat.description || ''
        })
      });

      const data = await response.json();
      if (response.ok) {
        fetchCategories();
        setCurrentView('categories');
      } else {
        alert(data.msg || 'Failed to add category');
      }
    } catch (error) {
      console.error('Error adding category:', error);
      alert('Network error while adding category');
    }
  };

  const handleDeleteCategory = (id) => {
    setCategories(categories.filter(c => c.id !== id));
    showToast('Category deleted successfully');
  };

  const handleToggleCategoryStatus = (id) => {
    setCategories(categories.map(c => c.id === id ? { ...c, status: !c.status } : c));
    showToast('Category status updated');
  };

  // Subcategory Handlers
  const handleAddSubcategory = (newSub) => {
    if (editingSubcategory) {
      setSubcategories(subcategories.map(s => s.id === editingSubcategory.id ? { ...s, ...newSub } : s));
      setEditingSubcategory(null);
      showToast('Subcategory updated successfully');
    } else {
      setSubcategories([...subcategories, { ...newSub, id: Date.now() }]);
      showToast('Subcategory added successfully');
    }
  };

  const handleDeleteSubcategory = (id) => {
    setSubcategories(subcategories.filter(s => s.id !== id));
    showToast('Subcategory deleted successfully');
  };

  const handleToggleSubStatus = (id) => {
    setSubcategories(subcategories.map(s => s.id === id ? { ...s, status: !s.status } : s));
    showToast('Subcategory status updated');
  };

  // Service Handlers
  const handleAddService = (newService) => {
    if (editingService) {
      setServices(services.map(s => s.id === editingService.id ? { ...s, ...newService } : s));
      setEditingService(null);
      showToast('Service updated successfully');
    } else {
      setServices([...services, { ...newService, id: Date.now() }]);
      showToast('Service added successfully');
    }
    setCurrentView('services');
  };

  const handleDeleteService = (id) => {
    setServices(services.filter(s => s.id !== id));
    showToast('Service deleted successfully');
  };

  const handleToggleServiceStatus = (id) => {
    setServices(services.map(s => s.id === id ? { ...s, status: !s.status } : s));
    showToast('Service status updated');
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
            setEditingService(null);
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
            {currentView === 'dashboard' && <Dashboard users={users} categories={categories} subcategories={subcategories} />}

            {currentView === 'users' && (
              <UsersList users={users} onDeleteUser={handleDeleteUser} onEditUser={(u) => { setEditingUser(u); setCurrentView('add-user'); }} onToggleStatus={handleToggleUserStatus} setCurrentView={setCurrentView} setUsers={setUsers} />
            )}

            {currentView === 'add-user' && (
              <AddUser onAddUser={editingUser ? handleEditUser : handleAddUser} setCurrentView={setCurrentView} initialData={editingUser} />
            )}

            {currentView === 'categories' && (
              <CategoriesList categories={categories} subcategories={subcategories} onDeleteCategory={handleDeleteCategory} onEditCategory={(c) => { setEditingCategory(c); setCurrentView('add-category'); }} onToggleStatus={handleToggleCategoryStatus} setCurrentView={setCurrentView} setCategories={setCategories} />
            )}

            {currentView === 'add-category' && (
              <AddCategory
                onAddCategory={editingCategory ? handleEditCategory : handleAddCategory}
                initialData={editingCategory}
                setCurrentView={setCurrentView}
                setEditingCategory={setEditingCategory}
              />
            )}

            {currentView === 'subcategories' && (
              <SubcategoriesList subcategories={subcategories} categories={categories} onDeleteSubcategory={handleDeleteSubcategory} onEditSubcategory={(s) => { setEditingSubcategory(s); setCurrentView('add-subcategory'); }} onToggleStatus={handleToggleSubStatus} setCurrentView={setCurrentView} setSubcategories={setSubcategories} />
            )}

            {currentView === 'add-subcategory' && (
              <AddSubcategory
                onAddSubcategory={editingSubcategory ? handleEditSubcategory : handleAddSubcategory}
                categories={categories}
                initialData={editingSubcategory}
                setCurrentView={setCurrentView}
                setEditingSubcategory={setEditingSubcategory}
              />
            )}

            {currentView === 'services' && (
              <ServicesList services={services} categories={categories} subcategories={subcategories} onDeleteService={handleDeleteService} onEditService={(s) => { setEditingService(s); setCurrentView('add-service'); }} onToggleStatus={handleToggleServiceStatus} setCurrentView={setCurrentView} />
            )}

            {currentView === 'add-service' && (
              <AddService onAddService={handleAddService} categories={categories} subcategories={subcategories} initialData={editingService} setCurrentView={setCurrentView} />
            )}
          </div>
        </main>
      </div>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default App;
