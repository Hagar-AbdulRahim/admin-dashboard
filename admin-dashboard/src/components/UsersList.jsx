import React from 'react';
import { User, Mail, Shield, MoreVertical, Edit2, Trash2 } from 'lucide-react';

const UsersList = ({ users, onDeleteUser, setCurrentView }) => {
  return (
    <div className='bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500'>
      <div className='overflow-x-auto'>
        <table className='w-full'>
          <thead>
            <tr className='bg-slate-50/50 border-b border-slate-100'>
              <th className='px-8 py-5 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest'>
                Subscriber
              </th>
              <th className='px-8 py-5 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest'>
                Access Level
              </th>
              <th className='px-8 py-5 text-left text-[11px] font-bold text-slate-400 uppercase tracking-widest'>
                Status
              </th>
              <th className='px-8 py-5 text-right text-[11px] font-bold text-slate-400 uppercase tracking-widest'>
                Actions
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-slate-50'>
            {users.map((user) => (
              <tr
                key={user.id}
                className='hover:bg-slate-50/50 transition-colors group'
              >
                <td className='px-8 py-5'>
                  <div className='flex items-center gap-4'>
                    <div className='w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm'>
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className='text-sm font-bold text-slate-900'>{user.name}</p>
                      <p className='text-xs text-slate-400 font-medium flex items-center gap-1.5'>
                        <Mail className='w-3 h-3' />
                        {user.email}
                      </p>
                    </div>
                  </div>
                </td>
                <td className='px-8 py-5'>
                  <div className='flex items-center gap-2'>
                    <Shield className='w-4 h-4 text-slate-400' />
                    <span className='text-sm font-semibold text-slate-600'>Admin</span>
                  </div>
                </td>
                <td className='px-8 py-5'>
                  <span className='inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-100 uppercase tracking-wide'>
                    Active
                  </span>
                </td>
                <td className='px-8 py-5'>
                  <div className='flex justify-end gap-2'>
                    <button className='p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-all-300'>
                      <Edit2 className='w-4 h-4' />
                    </button>
                    <button
                      onClick={() => onDeleteUser(user.id)}
                      className='p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all-300'
                    >
                      <Trash2 className='w-4 h-4' />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersList;
