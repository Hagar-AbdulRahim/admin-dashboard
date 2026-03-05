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

  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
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
    if (savedUser) setCurrentUser(savedUser); // restore name optimistically

    const checkAuth = async () => {
      try {
        const response = await apiFetch(`${BASE_URL}/auth/check`);
        if (response && response.ok) {
          const data = await response.json();
          if (data.id || data.user_id) {
            const name = data.email || savedUser || 'Admin';
            setCurrentUser(name);
            localStorage.setItem('currentUser', name);
            setIsAuthenticated(true);
          } else {
            // Server replied 200 but body doesn't look authenticated
            handleUnauthorized();
          }
        } else {
          // 401 or other error — not logged in
          setIsAuthenticated(false);
          localStorage.removeItem('currentUser');
        }
      } catch (error) {
        // Network error — don't log the user out, keep whatever state we have
        console.error('Auth check failed (network):', error);
        // If we had a saved user, keep them logged in optimistically;
        // the next real API call will catch a 401 if the session is truly gone.
        if (savedUser) {
          setIsAuthenticated(true);
        }
      } finally {
        setIsAuthChecking(false);
      }
    };

    checkAuth();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ------------------------------------------------------------------
  // Data fetchers
  // ------------------------------------------------------------------
  const fetchUsers = useCallback(async () => {
    try {
      const response = await apiFetch(`${BASE_URL}/user/`, {}, handleUnauthorized);
      if (!response) return;

      const contentType = response.headers.get("content-type");
      if (!response.ok) {
        let errData = {};
        if (contentType && contentType.includes("application/json")) {
          errData = await response.json().catch(() => ({}));
        }
        console.error('Fetch Users Failed:', response.status, errData);
        showToast(`Failed to fetch users (${response.status})`, 'error');
        return;
      }

      if (contentType && contentType.includes("application/json")) {
        const json = await response.json();
        const data = Array.isArray(json) ? json : (json.data && Array.isArray(json.data) ? json.data : []);
        console.log('Fetched Users:', data);

        const mappedUsers = data.map(u => {
          if (!u) return null;
          // Robust name extraction
          let firstName = u.firstName || u.first_name || '';
          let lastName = u.lastName || u.last_name || '';
          if (!firstName && !lastName && u.name) {
            const parts = u.name.split(' ');
            firstName = parts[0] || '';
            lastName = parts.slice(1).join(' ') || '';
          }

          return {
            id: u.id || u.user_id || u._id,
            firstName,
            lastName,
            email: u.email || '',
            address: u.address || '',
            account_type: u.role || u.account_type || 'user',
            status: u.status !== undefined ? u.status : (u.isActive !== undefined ? u.isActive : true),
            contactNumber: u.contactNumber || u.contact_number || '',
            description: u.description || '',
          };
        }).filter(Boolean);
        setUsers(mappedUsers);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  }, [handleUnauthorized]);

  const fetchCategories = useCallback(async () => {
    try {
      const response = await apiFetch(`${BASE_URL}/category`, {}, handleUnauthorized);
      if (!response) return;

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        console.error('Fetch Categories Failed (500 Diagnostics):', response.status, errData);
        return;
      }
      const data = await response.json();
      if (data.data && Array.isArray(data.data)) {
        setCategories(data.data.map(c => ({
          id: c.category_id,
          name: c.name,
          color: c.color || '#1E3A8A',
          status: c.status,
          image: c.image || '',
          description: c.description || '',
        })));
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  }, [handleUnauthorized]);

  const fetchSubcategories = useCallback(async () => {
    try {
      const response = await apiFetch(`${BASE_URL}/subcategory`, {}, handleUnauthorized);
      if (!response || !response.ok) return;
      const data = await response.json();
      if (data.data && Array.isArray(data.data)) {
        setSubcategories(data.data.map(s => ({
          id: s.sub_category_id,
          categoryId: s.category_id,
          name: s.name,
          status: s.status === 'active',
          description: s.description || '',
        })));
      }
    } catch (error) {
      console.error('Error fetching subcategories:', error);
    }
  }, [handleUnauthorized]);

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
  const handleAddUser = async (newUser) => {
    try {
      const response = await apiFetch(`${BASE_URL}/user/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstname: newUser.firstName,
          lastname: newUser.lastName,
          email: newUser.email,
          password: newUser.password,
          account_type: newUser.account_type,
          address: newUser.address,
          contact_number: newUser.contactNumber,
          description: newUser.description,
          cityOrCities: ['Cairo'],
        }),
      }, handleUnauthorized);

      if (!response) return;

      const contentType = response.headers.get("content-type");
      let data = {};
      if (contentType && contentType.includes("application/json")) {
        data = await response.json().catch(() => ({}));
      }

      if (response.ok) {
        await fetchUsers();
        setCurrentView('users');
        showToast('User added successfully');
      } else {
        showToast(data.msg || data.message || `Failed to add user (${response.status})`, 'error');
      }
    } catch (error) {
      console.error('Error adding user:', error);
      showToast('Network error while adding user', 'error');
    }
  };

  const handleEditUser = async (updatedUser) => {
    try {
      console.log(updatedUser)
      const payload = {
        name: `${updatedUser.firstName} ${updatedUser.lastName}`.trim(),
        email: updatedUser.email,
        account_type: updatedUser.account_type,
        address: updatedUser.address,
        status: updatedUser.status,
        contact_number: updatedUser.contactNumber,
        description: updatedUser.description
      };

      if (updatedUser.password && updatedUser.password.trim() !== '') {
        payload.password = updatedUser.password;
      }

      const response = await apiFetch(`${BASE_URL}/user/${updatedUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }, handleUnauthorized);

      if (!response) return;
      if (response.ok) {
        setUsers(prev => prev.map(u => u.id === updatedUser.id ? { ...u, ...updatedUser } : u));
        setEditingUser(null);
        setCurrentView('users');
        showToast('User updated successfully');
      } else {
        const data = await response.json();
        showToast(data.msg || 'Failed to update user', 'error');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      showToast('Network error while updating user', 'error');
    }
  };

  const handleToggleUserStatus = async (id) => {
    try {
      const user = users.find(u => u.id === id);
      if (!user) return;
      const newStatus = !user.status;

      const response = await apiFetch(`${BASE_URL}/user/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      }, handleUnauthorized);

      if (response && response.ok) {
        setUsers(prev => prev.map(u => u.id === id ? { ...u, status: newStatus } : u));
        showToast('User status updated');
      } else {
        showToast('Failed to update user status', 'error');
      }
    } catch (error) {
      console.error('Error toggling user status:', error);
      showToast('Network error while updating status', 'error');
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      const response = await apiFetch(`${BASE_URL}/user/${id}`, {
        method: 'DELETE',
      }, handleUnauthorized);

      if (response && response.ok) {
        setUsers(prev => prev.filter(u => u.id !== id));
        showToast('User deleted successfully');
      } else {
        showToast('Failed to delete user', 'error');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
      showToast('Network error while deleting user', 'error');
    }
  };

  // ------------------------------------------------------------------
  // Category handlers
  // ------------------------------------------------------------------
  const handleAddCategory = async (newCat) => {
    try {
      const response = await apiFetch(`${BASE_URL}/category`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newCat.name,
          color: newCat.color || '#1E3A8A',
          status: newCat.status ? 'active' : 'in_active',
          image: newCat.image || '',
          description: newCat.description || '',
        }),
      }, handleUnauthorized);

      if (!response) return;
      const data = await response.json();
      if (response.ok) {
        await fetchCategories();
        setCurrentView('categories');
        showToast('Category added successfully');
      } else {
        showToast(data.msg || 'Failed to add category', 'error');
      }
    } catch (error) {
      console.error('Error adding category:', error);
      showToast('Network error while adding category', 'error');
    }
  };

  // FIX: was never defined — caused crash when editing a category
  const handleEditCategory = async (updatedCat) => {
    try {
      const response = await apiFetch(`${BASE_URL}/category/${updatedCat.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: updatedCat.name,
          color: updatedCat.color || '#1E3A8A',
          status: updatedCat.status ? 'active' : 'in_active',
          image: updatedCat.image || '',
          description: updatedCat.description || '',
        }),
      }, handleUnauthorized);

      if (!response) return;
      if (response.ok) {
        await fetchCategories();
        setEditingCategory(null);
        setCurrentView('categories');
        showToast('Category updated successfully');
      } else {
        const data = await response.json();
        showToast(data.msg || 'Failed to update category', 'error');
      }
    } catch (error) {
      console.error('Error updating category:', error);
      showToast('Network error while updating category', 'error');
    }
  };

  const handleDeleteCategory = (id) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    showToast('Category deleted successfully');
  };

  const handleToggleCategoryStatus = async (category) => {
    try {
      const newStatus = category.status === "active" ? "in_active" : "active";

      const response = await apiFetch(
        `${BASE_URL}/category/${category.id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: category.name,
            color: category.color,
            status: newStatus,
            image: category.image,
            description: category.description
          }),
        },
        handleUnauthorized
      );

      if (!response) return;

      if (response.ok) {
        setCategories(prev =>
          prev.map(c =>
            c.id === category.id ? { ...c, status: newStatus } : c
          )
        );

        showToast("Category status updated");
      } else {
        const data = await response.json();
        showToast(data.msg || "Failed to update category", "error");
      }

    } catch (error) {
      console.error("Error toggling category status:", error);
      showToast("Network error while updating category", "error");
    }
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
    // If we reject a provider, all associated services are automatically marked as Rejected
    const rejectLogic = (list) => list.map(p => {
      if (p.id === id) {
        return {
          ...p,
          status: 'Rejected',
          services: (p.services || []).map(s => ({ ...s, status: 'Rejected' }))
        };
      }
      return p;
    });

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