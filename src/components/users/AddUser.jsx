import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';

const AddUser = ({ onAddUser, setCurrentView, initialData }) => {
  const isEdit = !!initialData;

  const [form, setForm] = useState({
    firstName: initialData?.firstName || '',
    lastName: initialData?.lastName || '',
    email: initialData?.email || '',
    contactNumber: initialData?.contactNumber || '',
    password: '',
    confirmPassword: '',
    account_type: initialData?.account_type || initialData?.role || 'admin',
    status: initialData?.status ?? true,
    address: initialData?.address || '',
    description: initialData?.description || '',
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!form.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Email is invalid';
    }

    // Password validation: required for new user, optional for edit
    if (!isEdit) {
      if (!form.password) newErrors.password = 'Password is required';
      if (!form.confirmPassword) newErrors.confirmPassword = 'Confirm password is required';
      if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords don't match";
    } else {
      // For edit: only validate if one of the password fields is filled
      if (form.password || form.confirmPassword) {
        if (form.password.length < 6) {
          newErrors.password = 'Password must be at least 6 characters';
        }
        if (form.password !== form.confirmPassword) {
          newErrors.confirmPassword = "Passwords don't match";
        }
      }
    }

    if (!form.contactNumber.trim()) newErrors.contactNumber = 'Contact number is required';
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.description.trim()) newErrors.description = 'Description is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log(initialData)
      onAddUser(isEdit ? { ...form, id: initialData.id } : form);
    }
  };

  const inputClass = (fieldName) => `w-full bg-white px-6 py-3 rounded-lg border-2 ${errors[fieldName] ? 'border-red-500' : 'border-gray-200'} focus:border-gray-400 transition-all text-homefix-text outline-none cursor-text focus:ring-4 focus:ring-gray-100 shadow-sm`;
  const labelClass = "text-[10px] font-black text-homefix-primary uppercase tracking-widest block mb-2 px-1";

  return (
    <div className='space-y-6' dir="ltr">
      {/* Top Header */}
      <div className='flex items-center justify-between'>
        <div className='bg-white border border-homefix-border rounded-xl px-8 py-3 shadow-sm'>
          <h2 className='text-lg font-bold text-homefix-primary tracking-tight'>{isEdit ? 'Update system user' : 'Add new system user'}</h2>
        </div>
        <button
          onClick={() => setCurrentView('users')}
          className='flex items-center gap-2 bg-homefix-primary text-white px-6 py-3 rounded-xl text-xs font-black hover:bg-homefix-primary/90 transition-all uppercase tracking-widest shadow-md active:scale-95'
        >
          <ChevronLeft className='w-4 h-4' />
          BACK
        </button>
      </div>

      {/* Form Card */}
      <div className='bg-white border border-homefix-border rounded-2xl p-10 shadow-premium'>
        <form onSubmit={handleSubmit} className='space-y-8 text-left'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='space-y-1'>
              <label className={labelClass}>
                First Name <span className='text-homefix-alert'>*</span>
              </label>
              <input
                type="text"
                placeholder="First Name"
                className={inputClass('firstName')}
                value={form.firstName}
                onChange={(e) => {
                  setForm({ ...form, firstName: e.target.value });
                  if (errors.firstName) setErrors({ ...errors, firstName: '' });
                }}
                dir="ltr"
              />
              {errors.firstName && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.firstName}</p>}
            </div>
            <div className='space-y-1'>
              <label className={labelClass}>
                Last Name <span className='text-homefix-alert'>*</span>
              </label>
              <input
                type="text"
                placeholder="Last Name"
                className={inputClass('lastName')}
                value={form.lastName}
                onChange={(e) => {
                  setForm({ ...form, lastName: e.target.value });
                  if (errors.lastName) setErrors({ ...errors, lastName: '' });
                }}
                dir="ltr"
              />
              {errors.lastName && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.lastName}</p>}
            </div>
            <div className='space-y-1'>
              <label className={labelClass}>
                User Type <span className='text-homefix-alert'>*</span>
              </label>
              <select
                className={`${inputClass('account_type')} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%22%20fill%3D%22none%22%20stroke%3D%22%231E3A8A%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_1.5rem_center] bg-no-repeat cursor-pointer text-xs font-bold`}
                value={form.account_type}
                onChange={(e) => setForm({ ...form, account_type: e.target.value })}
                dir="ltr"
              >
                <option value="admin">Admin</option>
                <option value="admin_user">Admin User</option>
              </select>
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='space-y-1'>
              <label className={labelClass}>
                Email <span className='text-homefix-alert'>*</span>
              </label>
              <input
                type="email"
                placeholder="example@mail.com"
                className={inputClass('email')}
                value={form.email}
                onChange={(e) => {
                  setForm({ ...form, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                dir="ltr"
              />
              {errors.email && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.email}</p>}
            </div>
            <div className='space-y-1'>
              <label className={labelClass}>
                Password <span className='text-homefix-alert'>*</span>
              </label>
              <input
                type="password"
                placeholder={isEdit ? "Leave empty to keep current" : "************"}
                className={inputClass('password')}
                autoComplete="new-password"
                value={form.password}
                onChange={(e) => {
                  setForm({ ...form, password: e.target.value });
                  if (errors.password) setErrors({ ...errors, password: '' });
                }}
                dir="ltr"
              />
              {errors.password && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.password}</p>}
            </div>
            <div className='space-y-1'>
              <label className={labelClass}>
                Confirm password <span className='text-homefix-alert'>*</span>
              </label>
              <input
                type="password"
                placeholder={isEdit ? "Leave empty to keep current" : "************"}
                className={inputClass('confirmPassword')}
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={(e) => {
                  setForm({ ...form, confirmPassword: e.target.value });
                  if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: '' });
                }}
                dir="ltr"
              />
              {errors.confirmPassword && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.confirmPassword}</p>}
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='space-y-1'>
              <label className={labelClass}>
                Contact Number <span className='text-homefix-alert'>*</span>
              </label>
              <input
                type="tel"
                placeholder="Contact Number"
                className={inputClass('contactNumber')}
                value={form.contactNumber}
                onChange={(e) => {
                  setForm({ ...form, contactNumber: e.target.value });
                  if (errors.contactNumber) setErrors({ ...errors, contactNumber: '' });
                }}
                dir="ltr"
              />
              {errors.contactNumber && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.contactNumber}</p>}
            </div>
            <div className='space-y-1'>
              <label className={labelClass}>
                Status <span className='text-homefix-alert'>*</span>
              </label>
              <select
                className={`${inputClass('status')} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%22%20fill%3D%22none%22%20stroke%3D%22%231E3A8A%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_1.5rem_center] bg-no-repeat cursor-pointer text-xs font-bold uppercase`}
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value === 'true' })}
                dir="ltr"
              >
                <option value="true">Active</option>
                <option value="false">Inactive</option>
              </select>
            </div>
            <div className='space-y-1'>
              <label className={labelClass}>
                Address <span className='text-homefix-alert'>*</span>
              </label>
              <input
                type="text"
                placeholder="Home Address"
                className={inputClass('address')}
                value={form.address}
                onChange={(e) => {
                  setForm({ ...form, address: e.target.value });
                  if (errors.address) setErrors({ ...errors, address: '' });
                }}
                dir="ltr"
              />
              {errors.address && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.address}</p>}
            </div>
          </div>

          <div className='space-y-1'>
            <label className={labelClass}>
              Description <span className='text-homefix-alert'>*</span>
            </label>
            <textarea
              rows="4"
              placeholder="Detailed description..."
              className={`${inputClass('description')} resize-none`}
              value={form.description}
              onChange={(e) => {
                setForm({ ...form, description: e.target.value });
                if (errors.description) setErrors({ ...errors, description: '' });
              }}
              dir="ltr"
            ></textarea>
            {errors.description && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.description}</p>}
          </div>

          <div className='flex justify-end pt-4'>
            <button
              type="submit"
              className="bg-homefix-primary text-white px-12 py-3.5 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-homefix-primary/90 transition-all shadow-xl active:scale-95"
            >
              {isEdit ? 'Update' : 'Save'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddUser;