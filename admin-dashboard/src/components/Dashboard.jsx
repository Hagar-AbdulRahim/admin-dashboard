import React from 'react';
import { Users, TrendingUp, Clock, ShieldCheck, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Total Users', value: '1,284', change: '+12.5%', icon: Users, color: 'primary', trend: 'up' },
    { label: 'Active Now', value: '42', change: '+4.3%', icon: Clock, color: 'emerald-500', trend: 'up' },
    { label: 'Growth Rate', value: '23%', change: '-2.1%', icon: TrendingUp, color: 'amber-500', trend: 'down' },
    { label: 'Security Score', value: '98/100', change: 'Stable', icon: ShieldCheck, color: 'indigo-500', trend: 'none' },
  ];

  return (
    <div className='space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700'>
      {/* Welcome Section */}
      <div className='bg-primary/5 border border-primary/10 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6'>
        <div className='space-y-2'>
          <h2 className='text-3xl font-bold text-slate-900'>Welcome back, Admin! 👋</h2>
          <p className='text-slate-500'>Here's what's happening with your system today.</p>
        </div>
        <button className='px-6 py-3 bg-white text-slate-900 rounded-2xl font-bold shadow-sm border border-slate-200 hover:bg-slate-50 transition-all-300'>
          Download Report
        </button>
      </div>

      {/* Stats Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className='bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all-300 group'>
              <div className='flex items-start justify-between mb-4'>
                <div className={`p-3 rounded-2xl bg-slate-50 group-hover:bg-primary group-hover:text-white transition-all-500`}>
                  <Icon className='w-6 h-6' />
                </div>
                {stat.trend !== 'none' && (
                  <span className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${stat.trend === 'up' ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'
                    }`}>
                    {stat.trend === 'up' ? <ArrowUpRight className='w-3 h-3' /> : <ArrowDownRight className='w-3 h-3' />}
                    {stat.change}
                  </span>
                )}
              </div>
              <p className='text-sm font-medium text-slate-500 uppercase tracking-wider'>{stat.label}</p>
              <h3 className='text-2xl font-bold text-slate-900 mt-1'>{stat.value}</h3>
            </div>
          );
        })}
      </div>

      {/* Placeholder for charts/recent activity */}
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        <div className='lg:col-span-2 bg-white rounded-3xl border border-slate-100 p-8 shadow-sm'>
          <div className='flex items-center justify-between mb-8'>
            <h3 className='text-lg font-bold text-slate-900'>User Activity Over Time</h3>
            <select className='bg-slate-50 border-none rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 outline-none'>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className='h-64 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center'>
            <p className='text-slate-400 font-medium'>Activity chart will be rendered here</p>
          </div>
        </div>

        <div className='bg-white rounded-3xl border border-slate-100 p-8 shadow-sm'>
          <h3 className='text-lg font-bold text-slate-900 mb-6'>System Health</h3>
          <div className='space-y-6'>
            {[
              { label: 'Database', status: 'Healthy', val: 92 },
              { label: 'Server Load', status: 'Moderate', val: 45 },
              { label: 'API Latency', status: 'Excellent', val: 15 },
            ].map((item, i) => (
              <div key={i} className='space-y-2'>
                <div className='flex justify-between text-sm font-semibold'>
                  <span className='text-slate-700'>{item.label}</span>
                  <span className='text-primary'>{item.status}</span>
                </div>
                <div className='h-2 bg-slate-100 rounded-full overflow-hidden'>
                  <div
                    className='h-full bg-primary transition-all duration-1000'
                    style={{ width: `${item.val}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
