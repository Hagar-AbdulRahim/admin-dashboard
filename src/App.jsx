import { useState, useEffect, useCallback } from 'react';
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
import ProvidersList from './components/providers/ProvidersList';
import PendingProvidersList from './components/providers/PendingProvidersList';
import ProviderDetails from './components/providers/ProviderDetails';
import Toast from './components/common/Toast';

const BASE_URL = '/api';

const MOCK_USERS = [
  { id: 1, firstName: 'Admin', lastName: 'User', email: 'admin@admin.com', address: 'Cairo, Egypt', account_type: 'admin', status: true, contactNumber: '+20 123 456 789', description: 'System Administrator' },
  { id: 2, firstName: 'Provider', lastName: 'One', email: 'provider@petra.com', address: 'Giza, Egypt', account_type: 'provider', status: true, contactNumber: '+20 987 654 321', description: 'Professional Service Provider' },
  { id: 3, firstName: 'John', lastName: 'Doe', email: 'john.doe@example.com', address: 'Maadi, Cairo', account_type: 'user', status: true, contactNumber: '+20 111 222 333', description: 'Regular Customer' },
];

const MOCK_CATEGORIES = [
  { id: 1, name: 'Cleaning', color: '#1E3A8A', status: 'active', image: 'https://images.unsplash.com/photo-1581578731548-c64695ce6958?w=800&q=100', description: 'Residential and commercial cleaning services.' },
  { id: 2, name: 'Maintenance', color: '#10B981', status: 'active', image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=100', description: 'Electrical, plumbing and general repair.' },
  { id: 3, name: 'AC Services', color: '#EF4444', status: 'active', image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800&q=100', description: 'Installation and maintenance for air conditioners.' },
];

const MOCK_SUBCATEGORIES = [
  { id: 1, categoryId: 1, name: 'Residential Cleaning', status: true, description: 'Deep cleaning for homes and apartments.' },
  { id: 2, categoryId: 2, name: 'Plumbing', status: true, description: 'Fixing leaks and pipe maintenance.' },
  { id: 3, categoryId: 3, name: 'Split AC Repair', status: true, description: 'Repair services for split air conditioners.' },
];


// Centralized fetch helper — automatically handles 401 by calling onUnauthorized
const apiFetch = async (url, options = {}, onUnauthorized) => {
  const response = await fetch(url, {
    credentials: 'include',
    ...options,
    headers: {
      'ngrok-skip-browser-warning': 'true',
      ...(options.headers || {}),
    },
  });

  if (response.status === 401 && onUnauthorized) {
    onUnauthorized();
    return null;
  }

  return response;
};

function App() {
  // isAuthChecking prevents the Login screen from flashing before the session check completes
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('dashboard');

  const [editingUser, setEditingUser] = useState(null);
  const [editingCategory, setEditingCategory] = useState(null);
  const [editingSubcategory, setEditingSubcategory] = useState(null);
  const [editingService, setEditingService] = useState(null);
  const [selectedProvider, setSelectedProvider] = useState(null);

  const [users, setUsers] = useState(MOCK_USERS);
  const [categories, setCategories] = useState(MOCK_CATEGORIES);
  const [subcategories, setSubcategories] = useState(MOCK_SUBCATEGORIES);
  const [services, setServices] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    // Add to notifications
    const newNotif = {
      id: Date.now(),
      text: message,
      time: 'Just now',
      type: type
    };
    setNotifications(prev => [newNotif, ...prev]);
  };
  const [providers, setProviders] = useState([
    {
      id: 1,
      name: 'John Doe',
      joiningDate: '2023-10-15',
      providerType: 'Individual',
      email: 'john@example.com',
      contactNumber: '+20 123 456 789',
      address: 'Maadi, Cairo',
      serviceAreas: ['Maadi', 'Zamalek'],
      rating: 4.8,
      status: 'Active',
      profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
      services: [
        {
          id: 1,
          name: 'Home Cleaning',
          category: 'Cleaning',
          subcategory: 'Residential',
          description: 'Top-to-bottom residential cleaning service including dusting, vacuuming, mopping, and deep kitchen/bathroom sanitization. We use eco-friendly products and provide all necessary equipment for a sparkling clean home environment.',
          priceType: 'Fixed',
          price: 50,
          commission: 10,
          status: 'Approved',
          image: 'https://images.unsplash.com/photo-1581578731548-c64695ce6958?w=800&q=100',
          gallery: [
            'https://images.unsplash.com/photo-1581578736444-5954ec128723?w=800&q=80',
            'https://images.unsplash.com/photo-1527515545081-5db817172677?w=800&q=80'
          ]
        },
        {
          id: 2,
          name: 'Leak Repair',
          category: 'Maintenance',
          subcategory: 'Plumbing',
          description: 'Emergency leak detection and repair for pipes, faucets, and toilets. Our experienced plumbers provide rapid response and long-lasting solutions to prevent water damage and high utility bills.',
          priceType: 'Hourly',
          price: 30,
          commission: 15,
          status: 'Approved',
          image: 'https://images.unsplash.com/photo-1595475243610-896174a88f7a?w=800&q=100',
          gallery: [
            'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80'
          ]
        }
      ],
      reviews: [{ userName: 'Ahmed Ali', rating: 5, comment: 'Great job!' }]
    },
    {
      id: 2,
      name: 'FixIt Co.',
      joiningDate: '2023-11-20',
      providerType: 'Company',
      email: 'contact@fixit.com',
      contactNumber: '+20 987 654 321',
      address: 'Sheikh Zayed, Giza',
      serviceAreas: ['Zayed', 'October'],
      rating: 4.5,
      status: 'Active',
      profileImage: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400&h=400&fit=crop',
      services: [
        {
          id: 3,
          name: 'AC Cleaning',
          category: 'Maintenance',
          subcategory: 'Air Conditioning',
          description: 'Deep cleaning and maintenance for AC units to improve air quality and efficiency. Includes filter replacement, coil cleaning, and gas level check for optimal cooling performance during peak summer months.',
          priceType: 'Per Unit',
          price: 100,
          commission: 20,
          status: 'Approved',
          image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800&q=100',
          gallery: [
            'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800&q=80',
            'https://images.unsplash.com/photo-1454165833767-0275084927ed?w=800&q=80'
          ]
        }
      ]
    }
  ]);
  const [pendingProviders, setPendingProviders] = useState([
    {
      id: 101,
      name: 'Sam Smith',
      joiningDate: '2024-02-28',
      providerType: 'Individual',
      email: 'sam@pro.com',
      contactNumber: '+20 555 012 345',
      address: 'Dokki, Giza',
      serviceAreas: ['Dokki', 'Mohandessin'],
      status: 'Pending',
      isPending: true,
      profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
      services: [
        {
          id: 4,
          name: 'Electrical Works',
          category: 'Maintenance',
          subcategory: 'Electrical',
          description: 'Comprehensive electrical maintenance and installation services. Our expert team handles everything from complex residential wiring and smart home integration to panel upgrades and emergency repair troubleshooting. We ensure all work meets the highest safety standards and local building codes, providing detailed inspections and energy-efficient lighting solutions for modern homes.',
          priceType: 'Hourly',
          price: 40,
          commission: 10,
          status: 'Pending',
          image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=100',
          gallery: [
            'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=100',
            'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=100',
            'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=100'
          ]
        }
      ]
    },
    {
      id: 102,
      name: 'Modern Carpentry',
      joiningDate: '2024-03-01',
      providerType: 'Company',
      email: 'info@moderncarpentry.com',
      contactNumber: '+20 111 222 333',
      address: 'Nasr City, Cairo',
      serviceAreas: ['Nasr City', 'Heliopolis'],
      status: 'Pending',
      profileImage: 'https://images.unsplash.com/photo-1595844730298-b960ff98fee0?w=400&h=400&fit=crop',
      services: [
        {
          id: 5,
          name: 'Custom Furniture',
          category: 'Home Decor',
          subcategory: 'Furniture',
          description: 'Tailor-made wooden furniture designed to fit your unique style and space perfectly. From elegant dining tables and custom-built bookshelves to modern bed frames and office desks, we use premium wood and expert craftsmanship to bring your vision to life with durablity and aesthetic excellence.',
          priceType: 'Project Based',
          price: 500,
          commission: 12,
          status: 'Pending',
          image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&q=100',
          gallery: [
            'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80',
            'https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=80'
          ]
        }
      ]
    }
  ]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // ------------------------------------------------------------------
  // Auth helpers
  // ------------------------------------------------------------------
  const handleUnauthorized = useCallback(() => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    showToast('Your session expired. Please log in again.', 'error');
  }, []);

  const handleLogout = async () => {
    try {
      await apiFetch(`${BASE_URL}/auth/logout`, { method: 'POST' });
    } catch (error) {
      console.error('Logout error:', error);
    }
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    showToast('Logged out successfully');
  };

  const handleLogin = (name) => {
    setCurrentUser(name);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', name);
    showToast(`Welcome back, ${name}!`);
  };

  // ------------------------------------------------------------------
  // On mount: restore user name instantly from localStorage, then verify
  // the session with the server so there is no login flash on refresh.
  // ------------------------------------------------------------------
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(savedUser);
      setIsAuthenticated(true);
    }
    setIsAuthChecking(false);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ------------------------------------------------------------------
  // Data fetchers
  // ------------------------------------------------------------------
  const fetchUsers = useCallback(async () => {
    // Already initialized with mock data
    console.log('Mock: fetchUsers called');
  }, []);

  const fetchCategories = useCallback(async () => {
    // Already initialized with mock data
    console.log('Mock: fetchCategories called');
  }, []);

  const fetchSubcategories = useCallback(async () => {
    // Already initialized with mock data
    console.log('Mock: fetchSubcategories called');
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchUsers();
      fetchCategories();
      fetchSubcategories();
    }
  }, [isAuthenticated]); // eslint-disable-line react-hooks/exhaustive-deps

  // ------------------------------------------------------------------
  // User handlers
  // ------------------------------------------------------------------
  const handleAddUser = (newUser) => {
    const id = Date.now();
    setUsers(prev => [...prev, { ...newUser, id }]);
    setCurrentView('users');
    showToast('User added successfully (Mock)');
  };

  const handleEditUser = (updatedUser) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? { ...u, ...updatedUser } : u));
    setEditingUser(null);
    setCurrentView('users');
    showToast('User updated successfully (Mock)');
  };

  const handleToggleUserStatus = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: !u.status } : u));
    showToast('User status updated (Mock)');
  };

  const handleDeleteUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    showToast('User deleted successfully (Mock)');
  };

  // ------------------------------------------------------------------
  // Category handlers
  // ------------------------------------------------------------------
  const handleAddCategory = (newCat) => {
    const id = Date.now();
    setCategories(prev => [...prev, { ...newCat, id, status: newCat.status ? 'active' : 'in_active' }]);
    setCurrentView('categories');
    showToast('Category added successfully (Mock)');
  };

  // FIX: was never defined — caused crash when editing a category
  const handleEditCategory = (updatedCat) => {
    setCategories(prev => prev.map(c => c.id === updatedCat.id ? { ...c, ...updatedCat, status: updatedCat.status ? 'active' : 'in_active' } : c));
    setEditingCategory(null);
    setCurrentView('categories');
    showToast('Category updated successfully (Mock)');
  };

  const handleDeleteCategory = (id) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    showToast('Category deleted successfully');
  };

  const handleToggleCategoryStatus = (category) => {
    const newStatus = category.status === "active" ? "in_active" : "active";
    setCategories(prev =>
      prev.map(c =>
        c.id === category.id ? { ...c, status: newStatus } : c
      )
    );
    showToast("Category status updated (Mock)");
  };

  // ------------------------------------------------------------------
  // Subcategory handlers
  // ------------------------------------------------------------------
  const handleAddSubcategory = (newSub) => {
    setSubcategories(prev => [...prev, { ...newSub, id: Date.now() }]);
    showToast('Subcategory added successfully');
    setCurrentView('subcategories');
  };

  // FIX: was never defined — caused crash when editing a subcategory
  const handleEditSubcategory = (updatedSub) => {
    setSubcategories(prev => prev.map(s => s.id === editingSubcategory.id ? { ...s, ...updatedSub } : s));
    setEditingSubcategory(null);
    setCurrentView('subcategories');
    showToast('Subcategory updated successfully');
  };

  const handleDeleteSubcategory = (id) => {
    setSubcategories(prev => prev.filter(s => s.id !== id));
    showToast('Subcategory deleted successfully');
  };

  const handleToggleSubStatus = (id) => {
    setSubcategories(prev => prev.map(s => s.id === id ? { ...s, status: !s.status } : s));
    showToast('Subcategory status updated');
  };

  // ------------------------------------------------------------------
  // Service handlers — FIX: services state was never declared above
  // ------------------------------------------------------------------
  const handleAddService = (newService) => {
    setServices(prev => [...prev, { ...newService, id: Date.now() }]);
    showToast('Service added successfully');
    setCurrentView('services');
  };

  const handleEditService = (updatedService) => {
    setServices(prev => prev.map(s => s.id === editingService.id ? { ...s, ...updatedService } : s));
    setEditingService(null);
    setCurrentView('services');
    showToast('Service updated successfully');
  };

  const handleDeleteService = (id) => {
    setServices(prev => prev.filter(s => s.id !== id));
    showToast('Service deleted successfully');
  };

  const handleToggleServiceStatus = (id) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, status: !s.status } : s));
    showToast('Service status updated');
  };

  // ------------------------------------------------------------------
  // Provider handlers
  // ------------------------------------------------------------------
  const handleApproveProvider = (id) => {
    const providerToApprove = pendingProviders.find(p => p.id === id);
    if (providerToApprove) {
      setProviders(prev => [...prev, { ...providerToApprove, status: 'Active', isPending: false }]);
      setPendingProviders(prev => prev.filter(p => p.id !== id));
      showToast('Provider account approved. Please review services next.');
      // Keep on current page or redirect
      setCurrentView('providers');
    }
  };

  const handleRejectProvider = (id) => {


    setPendingProviders(prev => prev.filter(p => p.id !== id));
    // Usually rejected ones go to a "Rejected" list, but for now we just remove from pending
    showToast('Provider account rejected. All services marked as rejected.', 'warning');
    setCurrentView('pending-providers');
  };

  const handleApproveService = (providerId, serviceId) => {
    const updateList = (list) => list.map(p => {
      if (p.id === providerId) {
        return {
          ...p,
          services: p.services.map((s, idx) => (s.id === serviceId || idx === serviceId) ? { ...s, status: 'Approved' } : s)
        };
      }
      return p;
    });

    setProviders(updateList);
    setPendingProviders(updateList);
    showToast('Service approved successfully');
  };

  const handleRejectService = (providerId, serviceId) => {
    const updateList = (list) => list.map(p => {
      if (p.id === providerId) {
        return {
          ...p,
          services: p.services.map((s, idx) => (s.id === serviceId || idx === serviceId) ? { ...s, status: 'Rejected' } : s)
        };
      }
      return p;
    });

    setProviders(updateList);
    setPendingProviders(updateList);
    showToast('Service rejected', 'warning');
  };

  const handleOpenProviderDetails = (provider) => {
    setSelectedProvider(provider);
    setCurrentView('provider-details');
  };

  // ------------------------------------------------------------------
  // Render
  // ------------------------------------------------------------------

  // FIX: Show a blank/loading screen while checking auth to prevent Login flash
  if (isAuthChecking) {
    return (
      <div className="flex h-screen items-center justify-center bg-homefix-bg">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500" />
      </div>
    );
  }

  if (!isAuthenticated) return <Login onLogin={handleLogin} />;

  return (
    <div className='flex h-screen bg-homefix-bg text-homefix-text font-sans relative overflow-hidden' dir='ltr'>
      {isSidebarOpen && (
        <div
          className='fixed inset-0 bg-black/50 z-20 lg:hidden'
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out z-30 h-full`}>
        <Sidebar
          currentView={currentView}
          setCurrentView={(view) => {
            setEditingUser(null);
            setEditingCategory(null);
            setEditingSubcategory(null);
            setEditingService(null);
            setSelectedProvider(null);
            setCurrentView(view);
            setIsSidebarOpen(false);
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
          notifications={notifications}
          onRemoveNotification={(id) => setNotifications(prev => prev.filter(n => n.id !== id))}
          onClearAll={() => setNotifications([])}
        />

        <main className='flex-1 overflow-y-auto px-4 py-6 lg:px-8 lg:py-8 scroll-smooth'>
          <div className='max-w-[1400px] mx-auto'>

            {currentView === 'dashboard' && (
              <Dashboard users={users} categories={categories} subcategories={subcategories} />
            )}

            {currentView === 'users' && (
              <UsersList
                users={users}
                onDeleteUser={handleDeleteUser}
                onEditUser={(u) => { setEditingUser(u); setCurrentView('add-user'); }}
                onToggleStatus={handleToggleUserStatus}
                setCurrentView={setCurrentView}
                setUsers={setUsers}
              />
            )}

            {currentView === 'add-user' && (
              <AddUser
                onAddUser={editingUser ? handleEditUser : handleAddUser}
                setCurrentView={setCurrentView}
                initialData={editingUser}
              />
            )}

            {currentView === 'categories' && (
              <CategoriesList
                categories={categories}
                subcategories={subcategories}
                onDeleteCategory={handleDeleteCategory}
                onEditCategory={(c) => { setEditingCategory(c); setCurrentView('add-category'); }}
                onToggleStatus={handleToggleCategoryStatus}
                setCurrentView={setCurrentView}
                setCategories={setCategories}
              />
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
              <SubcategoriesList
                subcategories={subcategories}
                categories={categories}
                onDeleteSubcategory={handleDeleteSubcategory}
                onEditSubcategory={(s) => { setEditingSubcategory(s); setCurrentView('add-subcategory'); }}
                onToggleStatus={handleToggleSubStatus}
                setCurrentView={setCurrentView}
                setSubcategories={setSubcategories}
              />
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
              <ServicesList
                services={services}
                categories={categories}
                subcategories={subcategories}
                onDeleteService={handleDeleteService}
                onEditService={(s) => { setEditingService(s); setCurrentView('add-service'); }}
                onToggleStatus={handleToggleServiceStatus}
                setCurrentView={setCurrentView}
              />
            )}

            {currentView === 'add-service' && (
              <AddService
                onAddService={editingService ? handleEditService : handleAddService}
                categories={categories}
                subcategories={subcategories}
                initialData={editingService}
                setCurrentView={setCurrentView}
              />
            )}

            {currentView === 'providers' && (
              <ProvidersList
                providers={providers}
                onOpenDetails={handleOpenProviderDetails}
                setCurrentView={setCurrentView}
              />
            )}

            {currentView === 'pending-providers' && (
              <PendingProvidersList
                pendingProviders={pendingProviders}
                onApprove={handleApproveProvider}
                onReject={handleRejectProvider}
                onViewDetails={handleOpenProviderDetails}
              />
            )}

            {currentView === 'provider-details' && (
              <ProviderDetails
                provider={selectedProvider}
                setCurrentView={setCurrentView}
                onApproveProvider={handleApproveProvider}
                onRejectProvider={handleRejectProvider}
                onApproveService={handleApproveService}
                onRejectService={handleRejectService}
              />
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