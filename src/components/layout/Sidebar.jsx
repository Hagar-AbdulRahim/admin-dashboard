/* eslint-disable react-hooks/static-components */
import { useState } from 'react';
import { Users, LogOut, LayoutDashboard, UserCircle, ChevronDown, ChevronRight, Palette, Layers, X, Briefcase, UserCheck } from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView, userName, onLogout, setIsOpen }) => {
  const [usersOpen, setUsersOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(true);
  const [providersOpen, setProvidersOpen] = useState(false);

  // New state for nested toggles
  const [catToggleOpen, setCatToggleOpen] = useState(true);
  const [subCatToggleOpen, setSubCatToggleOpen] = useState(false);

  // Accordion toggle handlers
  const toggleUsers = () => {
    if (!usersOpen) {
      setUsersOpen(true);
      setCategoriesOpen(false);
      setServicesOpen(false);
      setProvidersOpen(false);
    } else {
      setUsersOpen(false);
    }
  };

  const toggleCategories = () => {
    if (!categoriesOpen) {
      setCategoriesOpen(true);
      setUsersOpen(false);
      setServicesOpen(false);
      setProvidersOpen(false);
    } else {
      setCategoriesOpen(false);
    }
  };

  const toggleServices = () => {
    if (!servicesOpen) {
      setServicesOpen(true);
      setUsersOpen(false);
      setCategoriesOpen(false);
      setProvidersOpen(false);
    } else {
      setServicesOpen(false);
    }
  };

  const toggleProviders = () => {
    if (!providersOpen) {
      setProvidersOpen(true);
      setUsersOpen(false);
      setCategoriesOpen(false);
      setServicesOpen(false);
    } else {
      setProvidersOpen(false);
    }
  };


  const toggleCatLevel = () => {
    if (!catToggleOpen) {
      setCatToggleOpen(true);
      setSubCatToggleOpen(false);
    } else {
      setCatToggleOpen(false);
    }
  };

  const toggleSubCatLevel = () => {
    if (!subCatToggleOpen) {
      setSubCatToggleOpen(true);
      setCatToggleOpen(false);
    } else {
      setSubCatToggleOpen(false);
    }
  };

  const NavItem = ({ label, isActive, onClick, isSubItem = false }) => (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 py-3 text-sm rounded-xl transition-all duration-500 border-l-4 ${isSubItem ? 'pl-8 text-[11px]' : 'px-4'} ${isActive
        ? 'border-homefix-primary text-homefix-primary bg-homefix-primary/10 shadow-sm font-black'
        : 'border-transparent text-homefix-primary hover:bg-white hover:shadow-sm'
        }`}
    >
      <span className="font-bold">{label}</span>
    </button>
  );

  const SectionToggle = ({ isOpen, onClick, label, icon: Icon, activeViews = [], isSubToggle = false }) => {
    const isAnyChildActive = activeViews.includes(currentView);

    return (
      <button
        onClick={onClick}
        className={`w-full flex items-center justify-between transition-all duration-500 ${isSubToggle
          ? `px-4 py-3 rounded-xl text-sm ${isAnyChildActive && !isOpen ? 'bg-homefix-primary/10 text-homefix-primary font-black' : 'text-homefix-primary hover:bg-white hover:shadow-sm'}`
          : `px-5 py-4 rounded-2xl ${isAnyChildActive && !isOpen ? 'bg-homefix-primary/10' : 'hover:bg-white'}`
          } group`}
      >
        <div className='flex items-center gap-4'>
          {Icon && <Icon className={`transition-colors ${isSubToggle ? 'w-4 h-4' : 'w-5 h-5'} text-homefix-primary`} />}
          <span className={`font-black tracking-tight whitespace-nowrap text-homefix-primary ${isSubToggle ? 'text-xs' : ''}`}>{label}</span>
        </div>
        {isOpen ? <ChevronDown className={`text-homefix-primary/40 ${isSubToggle ? 'w-3 h-3' : 'w-4 h-4'}`} /> : <ChevronRight className={`text-homefix-primary/40 ${isSubToggle ? 'w-3 h-3' : 'w-4 h-4'}`} />}
      </button>
    );
  };

  return (
    <div className='w-64 bg-slate-50 text-homefix-primary flex flex-col h-full border-r border-[#1E3A8A]/10 transition-all duration-500 shadow-sm shrink-0 z-10'>
      {/* Mobile Close Button */}
      <button
        onClick={() => setIsOpen(false)}
        className='absolute top-4 right-4 p-2 bg-white rounded-lg lg:hidden shadow-sm'
      >
        <X className='w-5 h-5 text-homefix-primary' />
      </button>

      {/* User / Profile Section - Clean & Comfortable */}
      <div className='p-6 border-b border-blue-100'>
        <div className='flex items-center gap-4 group cursor-pointer'>
          <div className='w-11 h-11 rounded-xl bg-homefix-primary flex items-center justify-center border-2 border-white shadow-lg group-hover:scale-105 transition-transform duration-500'>
            <UserCircle className='w-6 h-6 text-white' />
          </div>
          <div className='flex-1 min-w-0'>
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-2'>
                <p className='text-sm font-black text-[#1E3A8A] truncate uppercase tracking-tight'>{userName || 'Admin'}</p>
                <div className='w-1.5 h-1.5 rounded-full bg-homefix-success animate-pulse'></div>
              </div>

            </div>
            <p className='text-[8px] text-homefix-primary font-bold uppercase tracking-widest mt-0.5'>Super Admin</p>
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <nav className='flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar active:none'>
        {/* Dashboard Link */}
        <button
          onClick={() => setCurrentView('dashboard')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${currentView === 'dashboard'
            ? 'bg-homefix-primary/10 text-homefix-primary shadow-sm font-black'
            : 'bg-white/40 text-homefix-primary hover:bg-white hover:shadow-sm'
            }`}
        >
          <LayoutDashboard className={`w-4 h-4 text-homefix-primary`} />
          <span className='text-sm font-black tracking-tight'>Dashboard</span>
        </button>

        {/* Users Group */}
        <div className='space-y-1.5'>
          <SectionToggle
            isOpen={usersOpen}
            onClick={toggleUsers}
            label="User Management"
            icon={Users}
            activeViews={['users', 'add-user']}
          />
          {usersOpen && (
            <div className='ml-4 space-y-1 animate-in fade-in slide-in-from-top-4 duration-500'>
              <NavItem viewId="users" label="List Users" isActive={currentView === 'users'} onClick={() => setCurrentView('users')} />
              <NavItem viewId="add-user" label="Add User" isActive={currentView === 'add-user'} onClick={() => setCurrentView('add-user')} />
            </div>
          )}
        </div>

        {/* Category Management Nested Group (3-Levels) */}
        <div className='space-y-1.5'>
          <SectionToggle
            isOpen={categoriesOpen}
            onClick={toggleCategories}
            label="Category Management"
            icon={Layers}
            activeViews={['categories', 'add-category', 'subcategories', 'add-subcategory']}
          />
          {categoriesOpen && (
            <div className='ml-4 space-y-1.5 animate-in fade-in slide-in-from-top-4 duration-500'>

              {/* Level 2: Category Toggle */}
              <div className='space-y-1'>
                <SectionToggle
                  isOpen={catToggleOpen}
                  onClick={toggleCatLevel}
                  label="Category"
                  icon={Palette}
                  isSubToggle={true}
                  activeViews={['categories', 'add-category']}
                />
                {catToggleOpen && (
                  <div className='ml-4 animate-in fade-in slide-in-from-top-2 duration-300'>
                    <NavItem isSubItem={true} label="Category List" isActive={currentView === 'categories'} onClick={() => setCurrentView('categories')} />
                    <NavItem isSubItem={true} label="Add Category" isActive={currentView === 'add-category'} onClick={() => setCurrentView('add-category')} />
                  </div>
                )}
              </div>

              {/* Level 2: Sub Category Toggle */}
              <div className='space-y-1 border-t border-blue-100 pt-1.5'>
                <SectionToggle
                  isOpen={subCatToggleOpen}
                  onClick={toggleSubCatLevel}
                  label="Sub Category"
                  icon={Layers}
                  isSubToggle={true}
                  activeViews={['subcategories', 'add-subcategory']}
                />
                {subCatToggleOpen && (
                  <div className='ml-4 animate-in fade-in slide-in-from-top-2 duration-300'>
                    <NavItem isSubItem={true} label="Sub Category List" isActive={currentView === 'subcategories'} onClick={() => setCurrentView('subcategories')} />
                    <NavItem isSubItem={true} label="Add Sub Category" isActive={currentView === 'add-subcategory'} onClick={() => setCurrentView('add-subcategory')} />
                  </div>
                )}
              </div>

            </div>
          )}
        </div>

        {/* Service Management Group */}
        <div className='space-y-1.5'>
          <SectionToggle
            isOpen={servicesOpen}
            onClick={toggleServices}
            label="Service Management"
            icon={Briefcase}
            activeViews={['services', 'add-service']}
          />
          {servicesOpen && (
            <div className='ml-4 space-y-1 animate-in fade-in slide-in-from-top-4 duration-500'>
              <NavItem viewId="services" label="Service List" isActive={currentView === 'services'} onClick={() => setCurrentView('services')} />
              <NavItem viewId="add-service" label="Add Service" isActive={currentView === 'add-service'} onClick={() => setCurrentView('add-service')} />
            </div>
          )}
        </div>


        {/* Providers Management Group */}
        <div className='space-y-1.5'>
          <SectionToggle
            isOpen={providersOpen}
            onClick={toggleProviders}
            label="Providers Management"
            icon={UserCheck}
            activeViews={['providers', 'pending-providers', 'provider-details']}
          />
          {providersOpen && (
            <div className='ml-4 space-y-1 animate-in fade-in slide-in-from-top-4 duration-500'>
              <NavItem viewId="providers" label="Approved Providers" isActive={currentView === 'providers'} onClick={() => setCurrentView('providers')} />
              <NavItem viewId="pending-providers" label="Pending Providers" isActive={currentView === 'pending-providers'} onClick={() => setCurrentView('pending-providers')} />
            </div>
          )}
        </div>

      </nav>

      {/* Logout - Smooth & Clear */}
      <div className='p-5 border-t border-blue-100 mt-auto'>
        <button
          onClick={onLogout}
          className='w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-homefix-primary text-white font-black hover:bg-red-600 transition-all border border-transparent active:scale-95'
        >
          <LogOut className='w-4 h-4' />
          <span className='tracking-widest text-[10px] uppercase'>logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
