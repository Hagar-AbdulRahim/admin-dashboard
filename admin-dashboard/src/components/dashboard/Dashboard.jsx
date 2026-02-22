import React from 'react';
// import { Users, TrendingUp, Clock, ShieldCheck, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const Dashboard = () => {
  /*
  const stats = [
    { label: 'Total Users', value: '1,284', change: '+12.5%', icon: Users, color: 'homefix-primary', trend: 'up' },
    { label: 'Active Now', value: '42', change: '+4.3%', icon: Clock, color: 'homefix-success', trend: 'up' },
    { label: 'Growth Rate', value: '23%', change: '-2.1%', icon: TrendingUp, color: 'homefix-accent', trend: 'down' },
    { label: 'Security Score', value: '98/100', change: 'Stable', icon: ShieldCheck, color: 'indigo-500', trend: 'none' },
  ];
  */

  return (
    <div className='space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700'>
      {/* Simple Dashboard Message */}
      <div className='bg-white border-2 border-homefix-accent/10 rounded-[32px] p-12 text-center shadow-premium bg-gradient-to-br from-white to-homefix-bg'>
        <h2 className='text-3xl font-black text-homefix-primary mb-4 tracking-tight'>Welcome to HomeFix Project Dashboard</h2>
        <p className='text-homefix-text/60 text-lg font-medium'>
          Manage your system with ease. Start by navigating through the blue-themed professional sidebar.
        </p>
      </div>

      {/* 
      <div className='bg-homefix-primary/5 border border-homefix-primary/10 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6'>
        <div className='space-y-2'>
          <h2 className='text-3xl font-bold text-homefix-text'>Welcome back, Admin!</h2>
          <p className='text-homefix-text/60 font-medium'>Here's what's happening with HomeFix today.</p>
        </div>
        <button className='px-6 py-3 bg-homefix-bg text-homefix-text rounded-2xl font-bold shadow-sm border border-homefix-secondary hover:bg-homefix-secondary transition-all-300'>
          Download Report
        </button>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className='bg-homefix-bg p-6 rounded-3xl border border-homefix-secondary shadow-sm hover:shadow-md transition-all-300 group'>
              <div className='flex items-start justify-between mb-4'>
                <div className={`p-3 rounded-2xl bg-homefix-secondary group-hover:bg-homefix-primary group-hover:text-white transition-all-500`}>
                  <Icon className='w-6 h-6' />
                </div>
                {stat.trend !== 'none' && (
                  <span className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                    stat.trend === 'up' ? 'text-homefix-success bg-homefix-success/10' : 'text-homefix-alert bg-homefix-alert/10'
                  }`}>
                    {stat.trend === 'up' ? <ArrowUpRight className='w-3 h-3' /> : <ArrowDownRight className='w-3 h-3' />}
                    {stat.change}
                  </span>
                )}
              </div>
              <p className='text-sm font-medium text-homefix-text/50 uppercase tracking-wider'>{stat.label}</p>
              <h3 className='text-2xl font-bold text-homefix-text mt-1'>{stat.value}</h3>
            </div>
          );
        })}
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        <div className='lg:col-span-2 bg-homefix-bg rounded-3xl border border-homefix-secondary p-8 shadow-sm'>
          <div className='flex items-center justify-between mb-8'>
            <h3 className='text-lg font-bold text-homefix-text'>User Activity Over Time</h3>
            <select className='bg-homefix-secondary border-none rounded-xl px-4 py-2 text-sm font-semibold text-homefix-text/60 outline-none'>
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className='h-64 bg-homefix-secondary/30 rounded-2xl border-2 border-dashed border-homefix-secondary flex items-center justify-center'>
            <p className='text-homefix-text/40 font-medium'>Activity chart will be rendered here</p>
          </div>
        </div>

        <div className='bg-homefix-bg rounded-3xl border border-homefix-secondary p-8 shadow-sm'>
          <h3 className='text-lg font-bold text-homefix-text mb-6'>System Health</h3>
          <div className='space-y-6'>
            {[
              { label: 'Database', status: 'Healthy', val: 92, color: 'bg-homefix-success' },
              { label: 'Server Load', status: 'Moderate', val: 45, color: 'bg-homefix-accent' },
              { label: 'API Latency', status: 'Excellent', val: 15, color: 'bg-homefix-primary' },
            ].map((item, i) => (
              <div key={i} className='space-y-2'>
                <div className='flex justify-between text-sm font-semibold'>
                  <span className='text-homefix-text/70'>{item.label}</span>
                  <span className='text-homefix-primary'>{item.status}</span>
                </div>
                <div className='h-2 bg-homefix-secondary rounded-full overflow-hidden'>
                  <div 
                    className={`h-full ${item.color} transition-all duration-1000`}
                    style={{ width: `${item.val}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      */}
    </div>
  );
};

export default Dashboard;
