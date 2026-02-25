import React from 'react';

const Dashboard = () => {
  return (
    <div className='space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700'>
      {/* Top Header */}
      <div className='flex items-center justify-between'>
        <div className='bg-white border border-homefix-border rounded-xl px-10 py-4 shadow-sm'>
          <h2 className='text-xl font-bold text-homefix-primary tracking-tight'>Administrative Overview</h2>
        </div>
      </div>

      <div className='bg-white border border-homefix-border rounded-2xl p-16 text-center shadow-premium relative overflow-hidden group'>
        <div className="absolute top-0 right-0 w-64 h-64 bg-homefix-primary/5 rounded-full -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-1000"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-homefix-accent/5 rounded-full -ml-16 -mb-16 transition-transform group-hover:scale-125 duration-1000"></div>

        <div className='max-w-3xl mx-auto space-y-6 relative z-10'>
          <div className='inline-flex items-center justify-center w-24 h-24 bg-homefix-primary text-white rounded-3xl mb-6 shadow-xl transform transition-transform group-hover:rotate-12 duration-500'>
            <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" />
              <path d="M9 22V12H15V22" />
            </svg>
          </div>
          <h2 className='text-4xl font-black text-homefix-text tracking-tight'>Welcome to Petra Project Admin Panel</h2>
          <p className='text-homefix-text/60 text-xl leading-relaxed font-medium'>
            Optimize your workflow with our advanced management tools.
            Monitor categories, subcategories, and system users from one centralized hub.
          </p>
          <div className='pt-12 grid grid-cols-1 md:grid-cols-3 gap-8'>
            <div className='p-8 bg-homefix-bg rounded-2xl border border-homefix-border hover:shadow-lg transition-all transform hover:-translate-y-1'>
              <p className='text-4xl font-black text-homefix-primary'>12</p>
              <p className='text-xs text-homefix-text/40 font-bold uppercase tracking-widest mt-2'>Core Categories</p>
            </div>
            <div className='p-8 bg-homefix-bg rounded-2xl border border-homefix-border hover:shadow-lg transition-all transform hover:-translate-y-1'>
              <p className='text-4xl font-black text-homefix-primary'>45</p>
              <p className='text-xs text-homefix-text/40 font-bold uppercase tracking-widest mt-2'>Subcategories</p>
            </div>
            <div className='p-8 bg-homefix-bg rounded-2xl border border-homefix-border hover:shadow-lg transition-all transform hover:-translate-y-1'>
              <p className='text-4xl font-black text-homefix-primary'>8</p>
              <p className='text-xs text-homefix-text/40 font-bold uppercase tracking-widest mt-2'>System Admins</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
