
import React, { useState } from 'react';
import { Mail, Shield, Edit2, Trash2, Phone, Eye, X, MapPin, User, Info, Search } from 'lucide-react';

const UsersList = ({ users, onDeleteUser, onEditUser, setCurrentView }) => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const closeModal = () => setSelectedUser(null);

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete user "${name}"? This action cannot be undone.`)) {
      onDeleteUser(id);
    }
  };

  const filteredUsers = users.filter(user => {
    const fullName = `${user.firstName || ''} ${user.lastName || ''}`.toLowerCase();
    return (
      fullName.includes(searchTerm.toLowerCase()) ||
      user.contactNumber?.includes(searchTerm) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className='space-y-6'>
      {/* Search Header */}
      <div className='flex flex-col md:flex-row md:items-center justify-between gap-4 bg-homefix-bg p-6 rounded-3xl border border-homefix-secondary shadow-sm'>
        <div className='relative flex-1 max-w-md'>
          <Search className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-homefix-text/30' />
          <input
            type="text"
            placeholder="Search by name, phone or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 px-5 py-4 pl-12 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left"
          />
        </div>
        <div className='flex items-center gap-2 text-xs font-bold text-homefix-text/40 px-2'>
          <span>Displaying {filteredUsers.length} users</span>
        </div>
      </div>

      <div className='bg-homefix-bg rounded-3xl border border-homefix-secondary shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500'>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead>
              <tr className='bg-homefix-secondary/50 border-b border-homefix-secondary'>
                <th className='px-6 py-4 text-left text-[11px] font-bold text-homefix-text/40 uppercase tracking-widest'>
                  Name
                </th>
                <th className='px-6 py-4 text-left text-[11px] font-bold text-homefix-text/40 uppercase tracking-widest'>
                  Contact Number
                </th>
                <th className='px-6 py-4 text-left text-[11px] font-bold text-homefix-text/40 uppercase tracking-widest'>
                  Role
                </th>
                <th className='px-6 py-4 text-left text-[11px] font-bold text-homefix-text/40 uppercase tracking-widest'>
                  Status
                </th>
                <th className='px-6 py-4 text-right text-[11px] font-bold text-homefix-text/40 uppercase tracking-widest'>
                  Action
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-homefix-secondary/50'>
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className='hover:bg-homefix-secondary/30 transition-colors group'
                >
                  <td className='px-6 py-4'>
                    <div className='flex items-center gap-3'>
                      <div className='w-9 h-9 rounded-full bg-homefix-primary/10 flex items-center justify-center text-homefix-primary font-bold text-xs'>
                        {user.firstName?.charAt(0)}
                      </div>
                      <div>
                        <p className='text-xs font-bold text-homefix-text'>{user.firstName} {user.lastName}</p>
                        <p className='text-[9px] text-homefix-text/40 font-medium'>{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <p className='text-xs font-medium text-homefix-text/70'>{user.contactNumber || 'N/A'}</p>
                  </td>
                  <td className='px-6 py-4'>
                    <span className='inline-flex items-center px-1.5 py-0.5 rounded bg-homefix-accent/10 text-homefix-accent text-[9px] font-bold uppercase tracking-wider'>
                      {user.role}
                    </span>
                  </td>
                  <td className='px-6 py-4'>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase ${user.status ? 'bg-homefix-success/10 text-homefix-success border border-homefix-success/20' : 'bg-homefix-alert/10 text-homefix-alert border border-homefix-alert/20'}`}>
                      {user.status ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className='px-6 py-4 text-right'>
                    <div className='flex justify-end items-center gap-1.5'>
                      <button
                        onClick={() => setSelectedUser(user)}
                        className='p-1.5 text-homefix-text/30 hover:text-homefix-accent hover:bg-homefix-accent/5 rounded-lg transition-all-300'
                        title="View Details"
                      >
                        <Eye className='w-3.5 h-3.5' />
                      </button>
                      <button
                        onClick={() => onEditUser(user)}
                        className='p-1.5 text-homefix-text/30 hover:text-homefix-primary hover:bg-homefix-primary/5 rounded-lg transition-all-300'
                        title="Edit"
                      >
                        <Edit2 className='w-3.5 h-3.5' />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id, `${user.firstName} ${user.lastName}`)}
                        className='p-1.5 text-homefix-text/30 hover:text-homefix-alert hover:bg-homefix-alert/5 rounded-lg transition-all-300'
                        title="Delete"
                      >
                        <Trash2 className='w-3.5 h-3.5' />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300 transition-all'>
          <div className='bg-homefix-bg w-full max-w-lg max-h-[85vh] rounded-[32px] border border-homefix-secondary shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col'>
            {/* Modal Header */}
            <div className='p-6 border-b border-homefix-secondary flex items-center justify-between bg-homefix-secondary/20 shrink-0'>
              <div className='flex items-center gap-3'>
                <div className='w-10 h-10 rounded-xl bg-homefix-primary flex items-center justify-center text-white'>
                  <User className='w-6 h-6' />
                </div>
                <div>
                  <h3 className='font-bold text-homefix-text'>User Details</h3>
                  <p className='text-[10px] text-homefix-text/40 font-bold uppercase tracking-widest'>Profile Information</p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className='p-2 hover:bg-homefix-secondary rounded-xl transition-all-300 text-homefix-text/40'
              >
                <X className='w-5 h-5' />
              </button>
            </div>

            {/* Modal Body */}
            <div className='p-8 space-y-6 overflow-y-auto custom-scrollbar flex-1'>
              <div className='flex items-center gap-6 p-4 bg-homefix-secondary/30 rounded-2xl border border-homefix-secondary'>
                <div className='w-20 h-20 rounded-2xl bg-homefix-primary text-white flex items-center justify-center text-3xl font-black shadow-lg shadow-homefix-primary/20'>
                  {selectedUser.firstName.charAt(0)}
                </div>
                <div className='space-y-1'>
                  <h4 className='text-xl font-bold text-homefix-text'>{selectedUser.firstName} {selectedUser.lastName}</h4>
                  <div className='flex items-center gap-2 text-homefix-accent font-bold text-xs'>
                    <Shield className='w-3 h-3' />
                    <span>{selectedUser.role}</span>
                  </div>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${selectedUser.status ? 'bg-homefix-success/10 text-homefix-success' : 'bg-homefix-alert/10 text-homefix-alert'}`}>
                    {selectedUser.status ? 'Active Account' : 'Inactive'}
                  </span>
                </div>
              </div>

              <div className='grid grid-cols-2 gap-4'>
                <div className='p-4 bg-homefix-secondary/10 rounded-2xl space-y-1.5'>
                  <div className='flex items-center gap-2 text-homefix-text/30'>
                    <Mail className='w-3.5 h-3.5' />
                    <span className='text-[10px] font-bold uppercase tracking-widest'>Email</span>
                  </div>
                  <p className='text-sm font-bold text-homefix-text break-all'>{selectedUser.email}</p>
                </div>
                <div className='p-4 bg-homefix-secondary/10 rounded-2xl space-y-1.5'>
                  <div className='flex items-center gap-2 text-homefix-text/30'>
                    <Phone className='w-3.5 h-3.5' />
                    <span className='text-[10px] font-bold uppercase tracking-widest'>Phone</span>
                  </div>
                  <p className='text-sm font-bold text-homefix-text'>{selectedUser.contactNumber || 'No Phone'}</p>
                </div>
                <div className='col-span-2 p-4 bg-homefix-secondary/10 rounded-2xl space-y-1.5'>
                  <div className='flex items-center gap-2 text-homefix-text/30'>
                    <MapPin className='w-3.5 h-3.5' />
                    <span className='text-[10px] font-bold uppercase tracking-widest'>Address</span>
                  </div>
                  <p className='text-sm font-bold text-homefix-text'>{selectedUser.address || 'No Address Provided'}</p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className='p-6 bg-homefix-secondary/20 border-t border-homefix-secondary flex justify-end shrink-0'>
              <button
                onClick={closeModal}
                className='px-8 py-3 bg-gradient-to-r from-homefix-primary to-homefix-accent text-white rounded-xl font-black text-sm shadow-lg shadow-homefix-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all'
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersList;
