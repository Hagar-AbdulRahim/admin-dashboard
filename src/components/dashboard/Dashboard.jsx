import React from 'react';
import { Users, Layout, Layers, ShieldCheck } from 'lucide-react';

const Dashboard = ({ users = [], categories = [], subcategories = [] }) => {
  const stats = [
    { label: 'Core Categories', value: categories.length, icon: Layout, color: 'bg-homefix-primary' },
    { label: 'Subcategories', value: subcategories.length, icon: Layers, color: 'bg-homefix-accent' },
    { label: 'System Admins', value: users.filter(u => u.account_type === 'admin' || u.account_type === 'user admin').length, icon: ShieldCheck, color: 'bg-indigo-500' },
    { label: 'Total Users', value: users.length, icon: Users, color: 'bg-blue-400' },
  ];

  return (
    <div className='space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700'>
      {/* Top Header */}
      <div className='flex items-center justify-between'>
        <div className='bg-white border border-homefix-border rounded-xl px-10 py-4 shadow-sm'>
          <h2 className='text-xl font-bold text-homefix-primary tracking-tight'>Administrative Overview</h2>
        </div>
      </div>

      <div className='bg-white border border-homefix-border rounded-3xl p-12 text-center shadow-premium relative overflow-hidden group'>
        <div className="absolute top-0 right-0 w-64 h-64 bg-homefix-primary/5 rounded-full -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-1000"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-homefix-accent/5 rounded-full -ml-16 -mb-16 transition-transform group-hover:scale-125 duration-1000"></div>

        <div className='max-w-4xl mx-auto space-y-6 relative z-10'>
          <div className='inline-flex items-center justify-center w-20 h-20 bg-homefix-primary text-white rounded-2xl mb-4 shadow-xl transform transition-transform group-hover:rotate-12 duration-500'>
            <ShieldCheck className="w-10 h-10" />
          </div>
          <h2 className='text-3xl font-black text-homefix-text tracking-tight'>Welcome to Petra Project Management</h2>
          <p className='text-homefix-text/60 text-lg leading-relaxed font-medium max-w-2xl mx-auto'>
            Centralized hub for monitoring categories, services, and user roles.
            Real-time insights for your service ecosystem.
          </p>

          <div className='pt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {stats.map((stat, index) => (
              <div key={index} className='p-6 bg-homefix-bg rounded-2xl border border-homefix-border hover:shadow-xl hover:border-homefix-primary/20 transition-all transform hover:-translate-y-1 bg-gradient-to-br from-white to-gray-50/50'>
                <div className={`w-12 h-12 ${stat.color} text-white rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-homefix-primary/10`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <p className='text-3xl font-black text-homefix-text'>{stat.value}</p>
                <p className='text-[10px] text-homefix-text/50 font-black uppercase tracking-widest mt-1'>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
