import React, { useState, useEffect } from 'react';
import { UserPlus, ArrowLeft, Mail, Lock, Phone, MapPin, FileText, UserCheck } from 'lucide-react';

const InputGroup = ({ label, icon: Icon, type = 'text', name, placeholder, required, value, onChange, bgColor }) => (
  <div className='space-y-2 group/field'>
    <label className='text-xs font-extra-bold text-homefix-accent uppercase tracking-widest px-1'>
      {label} {required && <span className='text-homefix-alert'>*</span>}
    </label>
    <div className='relative'>
      <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-homefix-accent/40 group-focus-within/field:text-homefix-primary transition-colors`}>
        <Icon className='w-4 h-4' />
      </div>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full bg-gray-50 px-5 py-4 pl-11 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left ${bgColor}`}
      />
    </div>
  </div>
);

const AddUser = ({ onAddUser, setCurrentView, initialData }) => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    contactNumber: '',
    address: '',
    description: '',
    status: true,
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...initialData,
        password: '', // Don't show password for editing
        confirmPassword: '',
      });
    }
  }, [initialData]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validateForm = () => {
    if (!formData.name || !formData.email || (!initialData && !formData.password)) {
      alert('Please fill in all required fields');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      return false;
    }

    if (!initialData || formData.password) {
      if (formData.password.length < 6) {
        alert('Password must be at least 6 characters');
        return false;
      }
      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match');
        return false;
      }
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onAddUser(formData);
    }
  };

  const isEdit = !!initialData;

  return (
    <div className='max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-700'>
      <div className='bg-white rounded-[32px] border-2 border-homefix-accent/10 shadow-premium overflow-hidden'>
        {/* Shimmering Blue Header */}
        <div className='p-8 border-b border-homefix-accent/20 flex items-center justify-between bg-gradient-to-br from-homefix-bg via-homefix-accent/5 to-homefix-accent/10'>
          <div className='flex items-center gap-5'>
            <div className='w-14 h-14 rounded-2xl bg-gradient-to-tr from-homefix-primary to-homefix-accent flex items-center justify-center text-white shadow-xl shadow-homefix-primary/30 border-2 border-white group-hover:rotate-6 transition-transform duration-500'>
              {isEdit ? <UserCheck className='w-7 h-7' /> : <UserPlus className='w-7 h-7' />}
            </div>
            <div>
              <h2 className='text-2xl font-black text-homefix-primary tracking-tight'>
                {isEdit ? 'Update User Information' : 'Create New User'}
              </h2>
            </div>
          </div>
          <button
            onClick={() => setCurrentView('users')}
            className='p-3 text-homefix-accent/40 hover:text-homefix-primary hover:bg-homefix-accent/10 rounded-2xl transition-all duration-300'
          >
            <ArrowLeft className='w-6 h-6' />
          </button>
        </div>

        <form onSubmit={handleSubmit} className='p-8 space-y-8'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6'>
            <InputGroup
              label='Full Name'
              icon={UserPlus}
              name='name'
              value={formData.name}
              onChange={handleInputChange}
              placeholder=''
              required
            />
            <InputGroup
              label='Username'
              icon={UserPlus}
              name='username'
              value={formData.username}
              onChange={handleInputChange}
              placeholder=''
              required
              bgColor='bg-homefix-accent/5'
            />
            <InputGroup
              label='Email Address'
              icon={Mail}
              type='email'
              name='email'
              value={formData.email}
              onChange={handleInputChange}
              placeholder=''
              required
            />
            <InputGroup
              label='Contact Number'
              icon={Phone}
              type='tel'
              name='contactNumber'
              value={formData.contactNumber}
              onChange={handleInputChange}
              placeholder=''
            />
            <InputGroup
              label='Password'
              icon={Lock}
              type='password'
              name='password'
              value={formData.password}
              onChange={handleInputChange}
              placeholder=''
              required
              bgColor='bg-homefix-accent/5'
            />
            <InputGroup
              label='Confirm Password'
              icon={Lock}
              type='password'
              name='confirmPassword'
              value={formData.confirmPassword}
              onChange={handleInputChange}
              placeholder=''
              required
            />
          </div>

          <div className='space-y-2 group/field'>
            <label className='text-xs font-extra-bold text-homefix-accent uppercase tracking-widest px-1'>
              Resident Address
            </label>
            <div className='relative'>
              <div className='absolute top-3.5 left-4 text-homefix-accent/40 group-focus-within/field:text-homefix-primary transition-colors'>
                <MapPin className='w-4 h-4' />
              </div>
              <input
                type='text'
                name='address'
                value={formData.address}
                onChange={handleInputChange}
                placeholder='Detailed address...'
                className="w-full bg-gray-50 px-5 py-4 pl-11 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left"
              />
            </div>
          </div>

          <div className='space-y-2 group/field'>
            <label className='text-xs font-extra-bold text-homefix-accent uppercase tracking-widest px-1'>
              Account Description
            </label>
            <div className='relative'>
              <div className='absolute top-3.5 left-4 text-homefix-accent/40 group-focus-within/field:text-homefix-primary transition-colors'>
                <FileText className='w-4 h-4' />
              </div>
              <textarea
                name='description'
                value={formData.description}
                onChange={handleInputChange}
                placeholder='Additional notes here...'
                rows='3'
                className="w-full bg-gray-50 px-5 py-4 pl-11 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left resize-none"
              ></textarea>
            </div>
          </div>

          <div className='flex items-center justify-between p-6 bg-homefix-secondary rounded-3xl'>
            <div className='space-y-1'>
              <p className='text-sm font-bold text-homefix-text'>Account Status</p>
              <p className='text-xs text-homefix-text/40'>When active, the user will be able to log in immediately.</p>
            </div>
            <label className='relative inline-flex items-center cursor-pointer'>
              <input
                type='checkbox'
                name='status'
                checked={formData.status}
                onChange={handleInputChange}
                className='sr-only peer'
              />
              <div className="w-12 h-6 bg-homefix-text/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 rtl:peer-checked:after:-translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-homefix-success"></div>
            </label>
          </div>

          <div className='flex items-center gap-4 pt-4'>
            <button
              type='button'
              onClick={() => setCurrentView('users')}
              className='flex-1 py-4 px-6 border-2 border-homefix-primary/20 bg-gradient-to-r from-homefix-bg to-white text-homefix-primary rounded-2xl font-black hover:border-homefix-primary transition-all duration-300'
            >
              Cancel
            </button>
            <button
              type='submit'
              className='flex-[2] py-4 px-6 bg-gradient-to-r from-homefix-primary to-homefix-accent text-white rounded-2xl font-black shadow-xl shadow-homefix-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300'
            >
              {isEdit ? 'Update Account' : 'Create Account'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUser;
