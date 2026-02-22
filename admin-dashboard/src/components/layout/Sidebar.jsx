import React, { useState } from 'react';
import { Users, LogOut, LayoutDashboard, UserCircle, ChevronDown, ChevronRight, Palette, Layers, X } from 'lucide-react';

const Sidebar = ({ currentView, setCurrentView, userName, onLogout, isOpen, setIsOpen }) => {
  const [usersOpen, setUsersOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(true);

  // New state for nested toggles
  const [catToggleOpen, setCatToggleOpen] = useState(true);
  const [subCatToggleOpen, setSubCatToggleOpen] = useState(false);

  // Accordion toggle handlers
  const toggleUsers = () => {
    if (!usersOpen) {
      setUsersOpen(true);
      setCategoriesOpen(false);
    } else {
      setUsersOpen(false);
    }
  };

  const toggleCategories = () => {
    if (!categoriesOpen) {
      setCategoriesOpen(true);
      setUsersOpen(false);
    } else {
      setCategoriesOpen(false);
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

  const NavItem = ({ viewId, label, isActive, onClick, isSubItem = false }) => (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 py-2.5 text-sm rounded-xl transition-all duration-500 border-l-4 ${isSubItem ? 'pl-6 text-[11px]' : 'px-4'} ${isActive
        ? 'border-homefix-primary text-white bg-gradient-to-r from-homefix-primary to-homefix-accent shadow-md font-black italic'
        : 'border-transparent text-homefix-text/40 hover:text-homefix-primary hover:border-homefix-primary/20 hover:bg-homefix-bg'
        }`}
    >
      <span>{label}</span>
    </button>
  );

  const SectionToggle = ({ isOpen, onClick, label, icon: Icon, activeViews = [], isSubToggle = false }) => {
    const isAnyChildActive = activeViews.includes(currentView);

    return (
      <button
        onClick={onClick}
        className={`w-full flex items-center justify-between transition-all duration-500 border-2 ${isSubToggle
          ? `px-4 py-2.5 rounded-xl text-sm ${isAnyChildActive && !isOpen ? 'border-homefix-primary/20 bg-homefix-primary/5 text-homefix-primary' : 'border-transparent text-homefix-text/40 hover:text-homefix-primary hover:border-homefix-primary/20 hover:bg-homefix-bg'}`
          : `px-5 py-4 rounded-2xl ${isAnyChildActive && !isOpen ? 'border-homefix-primary/20 bg-homefix-primary/5' : 'border-transparent hover:border-homefix-primary/20 hover:bg-homefix-bg'}`
          } group`}
      >
        <div className='flex items-center gap-4'>
          {Icon && <Icon className={`transition-colors ${isSubToggle ? 'w-4 h-4' : 'w-5 h-5'} ${isAnyChildActive ? 'text-homefix-primary' : 'text-homefix-accent group-hover:text-homefix-primary'}`} />}
          <span className={`font-bold tracking-tight ${isAnyChildActive ? 'text-homefix-primary' : ''} ${isSubToggle ? 'text-xs' : ''}`}>{label}</span>
        </div>
        {isOpen ? <ChevronDown className={`text-homefix-accent ${isSubToggle ? 'w-3 h-3' : 'w-4 h-4'}`} /> : <ChevronRight className={`text-homefix-accent ${isSubToggle ? 'w-3 h-3' : 'w-4 h-4'}`} />}
      </button>
    );
  };

  return (
    <div className='w-64 bg-white text-homefix-text flex flex-col h-full border-r border-homefix-accent/10 transition-all-500 shadow-xl shadow-homefix-accent/5 shrink-0 z-10'>
      {/* Mobile Close Button */}
      <button
        onClick={() => setIsOpen(false)}
        className='absolute top-4 right-4 p-2 bg-homefix-bg rounded-lg lg:hidden'
      >
        <X className='w-5 h-5 text-homefix-text' />
      </button>

      {/* User / Profile Section - Shining & Bright */}
      <div className='p-6 border-b border-homefix-secondary bg-gradient-to-br from-white via-white to-homefix-accent/5'>
        <div className='flex items-center gap-3 group cursor-pointer'>
          <div className='w-11 h-11 rounded-xl bg-gradient-to-tr from-homefix-primary to-homefix-accent flex items-center justify-center border-2 border-white shadow-shining group-hover:scale-105 transition-transform duration-500'>
            <UserCircle className='w-6 h-6 text-white' />
          </div>
          <div className='flex-1 min-w-0'>
            <p className='text-xs font-black text-homefix-primary truncate text-left uppercase tracking-tight'>{userName || 'Administrator'}</p>
            <div className='flex items-center gap-1.5 mt-0.5'>
              <div className='w-1 h-1 rounded-full bg-homefix-success animate-pulse'></div>
              <p className='text-[9px] text-homefix-accent font-black truncate text-left uppercase tracking-widest'>Super Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <nav className='flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar active:none'>
        {/* Dashboard Link */}
        <button
          onClick={() => setCurrentView('dashboard')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-500 group border-2 ${currentView === 'dashboard'
            ? 'bg-gradient-to-r from-homefix-primary to-homefix-accent border-transparent text-white shadow-shining'
            : 'bg-transparent border-transparent hover:border-homefix-primary/20 hover:bg-homefix-bg hover:text-homefix-primary'
            }`}
        >
          <LayoutDashboard className={`w-4 h-4 transition-transform group-hover:rotate-12 ${currentView === 'dashboard' ? 'text-white' : 'text-homefix-accent group-hover:text-homefix-primary'}`} />
          <span className='text-sm font-bold tracking-tight'>Dashboard</span>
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
            <div className='ml-9 space-y-1 animate-in fade-in slide-in-from-top-4 duration-500'>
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
            icon={Palette}
            activeViews={['categories', 'add-category', 'subcategories', 'add-subcategory']}
          />
          {categoriesOpen && (
            <div className='ml-9 space-y-1.5 animate-in fade-in slide-in-from-top-4 duration-500'>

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
                  <div className='animate-in fade-in slide-in-from-top-2 duration-300'>
                    <NavItem isSubItem={true} label="Category List" isActive={currentView === 'categories'} onClick={() => setCurrentView('categories')} />
                    <NavItem isSubItem={true} label="Add Category" isActive={currentView === 'add-category'} onClick={() => setCurrentView('add-category')} />
                  </div>
                )}
              </div>

              {/* Level 2: Sub Category Toggle */}
              <div className='space-y-1 border-t border-homefix-secondary/30 pt-1.5'>
                <SectionToggle
                  isOpen={subCatToggleOpen}
                  onClick={toggleSubCatLevel}
                  label="Sub Category"
                  icon={Layers}
                  isSubToggle={true}
                  activeViews={['subcategories', 'add-subcategory']}
                />
                {subCatToggleOpen && (
                  <div className='animate-in fade-in slide-in-from-top-2 duration-300'>
                    <NavItem isSubItem={true} label="Sub Category List" isActive={currentView === 'subcategories'} onClick={() => setCurrentView('subcategories')} />
                    <NavItem isSubItem={true} label="Add Sub Category" isActive={currentView === 'add-subcategory'} onClick={() => setCurrentView('add-subcategory')} />
                  </div>
                )}
              </div>

            </div>
          )}
        </div>
      </nav>

      {/* Logout - Smooth & Clear */}
      <div className='p-5 border-t border-homefix-secondary bg-homefix-bg/30 mt-auto'>
        <button
          onClick={onLogout}
          className='w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-homefix-text/40 hover:bg-homefix-alert/10 hover:text-homefix-alert border-2 border-transparent hover:border-homefix-alert/20 transition-all duration-500 group'
        >
          <LogOut className='w-4 h-4 group-hover:-translate-x-1 transition-transform' />
          <span className='font-black tracking-widest text-[10px] uppercase'>Secure Sign Out</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
