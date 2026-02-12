import React, { useState } from 'react';
import { UserPlus, ArrowLeft, Mail, Lock, Phone, MapPin, FileText } from 'lucide-react';

const AddUser = ({ onAddUser, setCurrentView }) => {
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

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.password) {
      if (formData.password !== formData.confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      onAddUser(formData);
    } else {
      alert('Please fill in all required fields');
    }
  };

  const InputGroup = ({ label, icon: Icon, type = 'text', name, placeholder, required, value, bgColor }) => (
    <div className='space-y-2'>
      <label className='text-xs font-bold text-slate-500 uppercase tracking-widest px-1'>
        {label} {required && <span className='text-rose-500'>*</span>}
      </label>
      <div className='relative group'>
        <div className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors`}>
          <Icon className='w-4 h-4' />
        </div>
        <input
          type={type}
          name={name}
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          required={required}
          className={`w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/20 focus:bg-white transition-all-300 ${bgColor}`}
        />
      </div>
    </div>
  );

  return (
    <div className='max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500'>
      <div className='bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden'>
        <div className='p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/30'>
          <div className='flex items-center gap-4'>
            <div className='w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary'>
              <UserPlus className='w-6 h-6' />
            </div>
            <div>
              <h2 className='text-xl font-bold text-slate-900'>Create New User</h2>
              <p className='text-sm text-slate-500 font-medium'>Fill in the details to register a new admin account.</p>
            </div>
          </div>
          <button
            onClick={() => setCurrentView('users')}
            className='p-3 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-2xl transition-all-300'
          >
            <ArrowLeft className='w-5 h-5' />
          </button>
        </div>

        <form onSubmit={handleSubmit} className='p-8 space-y-8'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6'>
            <InputGroup
              label='Full Name'
              icon={UserPlus}
              name='name'
              value={formData.name}
              placeholder='John Doe'
              required
            />
            <InputGroup
              label='Username'
              icon={UserPlus}
              name='username'
              value={formData.username}
              placeholder='johndoe123'
              required
              bgColor='bg-indigo-50/30'
            />
            <InputGroup
              label='Email Address'
              icon={Mail}
              type='email'
              name='email'
              value={formData.email}
              placeholder='john@example.com'
              required
            />
            <InputGroup
              label='Contact Number'
              icon={Phone}
              type='tel'
              name='contactNumber'
              value={formData.contactNumber}
              placeholder='+1 (555) 000-0000'
            />
            <InputGroup
              label='Password'
              icon={Lock}
              type='password'
              name='password'
              value={formData.password}
              placeholder='••••••••'
              required
              bgColor='bg-indigo-50/30'
            />
            <InputGroup
              label='Confirm Password'
              icon={Lock}
              type='password'
              name='confirmPassword'
              value={formData.confirmPassword}
              placeholder='••••••••'
              required
            />
          </div>

          <div className='space-y-2'>
            <label className='text-xs font-bold text-slate-500 uppercase tracking-widest px-1'>
              Resident Address
            </label>
            <div className='relative'>
              <div className='absolute top-3.5 left-4 text-slate-400'>
                <MapPin className='w-4 h-4' />
              </div>
              <input
                type='text'
                name='address'
                value={formData.address}
                onChange={handleInputChange}
                placeholder='123 Modern Street, Tech City'
                className='w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/20 focus:bg-white transition-all-300'
              />
            </div>
          </div>

          <div className='space-y-2'>
            <label className='text-xs font-bold text-slate-500 uppercase tracking-widest px-1'>
              Account Description
            </label>
            <div className='relative'>
              <div className='absolute top-3.5 left-4 text-slate-400'>
                <FileText className='w-4 h-4' />
              </div>
              <textarea
                name='description'
                value={formData.description}
                onChange={handleInputChange}
                placeholder='Brief description about the user role or permissions...'
                rows='3'
                className='w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary/20 focus:bg-white transition-all-300 resize-none'
              ></textarea>
            </div>
          </div>

          <div className='flex items-center justify-between p-6 bg-slate-50 rounded-3xl'>
            <div className='space-y-1'>
              <p className='text-sm font-bold text-slate-900'>Account Status</p>
              <p className='text-xs text-slate-500'>This user will be able to log in immediately.</p>
            </div>
            <label className='relative inline-flex items-center cursor-pointer'>
              <input
                type='checkbox'
                name='status'
                checked={formData.status}
                onChange={handleInputChange}
                className='sr-only peer'
              />
              <div className="w-14 h-7 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:start-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className='flex items-center gap-4 pt-4'>
            <button
              type='button'
              onClick={() => setCurrentView('users')}
              className='flex-1 py-4 px-6 border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all-300'
            >
              Cancel
            </button>
            <button
              type='submit'
              className='flex-[2] py-4 px-6 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all-300'
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUser;
