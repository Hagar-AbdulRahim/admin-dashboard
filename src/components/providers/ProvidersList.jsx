import React, { useState } from 'react';
import { ChevronsUpDown, Search, UserCheck, Eye, Star } from 'lucide-react';

const ProvidersList = ({ providers, onOpenDetails, setCurrentView }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('ALL');

    const filtered = providers.filter(provider => {
        const fullName = `${provider.name || ''}`.toLowerCase();
        const matchSearch =
            fullName.includes(searchTerm.toLowerCase()) ||
            provider.contactNumber?.includes(searchTerm) ||
            provider.providerType?.toLowerCase().includes(searchTerm.toLowerCase());

        const matchType = filterType === 'ALL' || provider.providerType === filterType;

        return matchSearch && matchType;
    });

    return (
        <div className='space-y-6 animate-in fade-in duration-500'>
            {/* Top Header */}
            <div className='flex items-center justify-between'>
                <div className='bg-white border border-homefix-border rounded-xl px-8 py-4 shadow-sm'>
                    <h2 className='text-lg font-bold text-homefix-primary tracking-tight'>Approved Providers</h2>
                </div>
            </div>

            {/* Filter Bar */}
            <div className='bg-white border border-homefix-border rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm'>
                <div className='flex items-center gap-4 flex-1'>
                    <div className='flex items-center relative group flex-1 max-w-md'>
                        <input
                            type='text'
                            placeholder='Search providers...'
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className='w-full border-2 border-homefix-border rounded-xl pl-12 pr-4 py-3 text-sm outline-none focus:border-homefix-primary-dark focus:ring-4 focus:ring-homefix-primary-dark/5 transition-all text-left bg-gray-50/50'
                        />
                        <div className='absolute left-4 p-1 bg-gray-400/20 rounded-lg'>
                            <Search className='w-4 h-4 text-gray-500' />
                        </div>
                    </div>

                    <select
                        value={filterType}
                        onChange={e => setFilterType(e.target.value)}
                        className='bg-white border border-homefix-border text-homefix-text/60 text-xs font-bold uppercase tracking-widest rounded-xl px-6 py-3 outline-none focus:border-homefix-primary transition-colors'
                    >
                        <option value='ALL'>ALL TYPES</option>
                        <option value='Individual'>Individual</option>
                        <option value='Company'>Company</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className='bg-white border border-homefix-border rounded-2xl overflow-hidden shadow-premium'>
                <div className="overflow-x-auto">
                    <table className='w-full text-left border-collapse'>
                        <thead>
                            <tr className='bg-homefix-primary text-white'>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10'>
                                    <div className='flex items-center gap-2'>
                                        <ChevronsUpDown className='w-3 h-3 text-white/40' /> Name
                                    </div>
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10 text-center'>
                                    Joining Date
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10 text-center'>
                                    Type
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10 text-center'>
                                    Services
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10 text-center'>
                                    Contact
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10 text-center'>
                                    Rating
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10 text-center'>
                                    Status
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] text-center'>
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-gray-100'>
                            {filtered.map((provider, idx) => (
                                <tr key={provider.id} className={`${idx % 2 === 1 ? 'bg-gray-50/50' : 'bg-white'} hover:bg-homefix-primary/5 transition-colors group`}>
                                    <td className='px-6 py-5 border-r border-gray-100'>
                                        <div className='flex items-center gap-3'>
                                            <div className='w-8 h-8 rounded-full bg-homefix-primary/10 flex items-center justify-center text-homefix-primary font-black text-[10px]'>
                                                {provider.name?.charAt(0)}
                                            </div>
                                            <span className='text-xs text-homefix-text font-bold'>{provider.name}</span>
                                        </div>
                                    </td>
                                    <td className='px-6 py-5 text-[11px] text-homefix-text/60 text-center font-bold border-r border-gray-100'>
                                        {provider.joiningDate}
                                    </td>
                                    <td className='px-6 py-5 text-center border-r border-gray-100'>
                                        <span className='px-3 py-1 bg-homefix-bg text-homefix-primary text-[9px] font-black uppercase tracking-widest rounded-lg border border-homefix-border'>
                                            {provider.providerType}
                                        </span>
                                    </td>
                                    <td className='px-6 py-5 text-[11px] text-homefix-text/60 text-center font-bold border-r border-gray-100'>
                                        {provider.services?.length || 0} Services
                                    </td>
                                    <td className='px-6 py-5 text-[11px] text-homefix-text/60 text-center font-bold border-r border-gray-100'>
                                        {provider.contactNumber}
                                    </td>
                                    <td className='px-6 py-5 text-center border-r border-gray-100'>
                                        <div className='flex items-center justify-center gap-1'>
                                            <Star className='w-3 h-3 text-yellow-400 fill-yellow-400' />
                                            <span className='text-xs font-bold text-homefix-text'>{provider.rating?.toFixed(1) || '0.0'}</span>
                                        </div>
                                    </td>
                                    <td className='px-6 py-5 text-center border-r border-gray-100'>
                                        <span className='px-2 py-1 bg-green-100 text-green-700 text-[9px] font-black uppercase tracking-widest rounded-lg'>
                                            {provider.status}
                                        </span>
                                    </td>
                                    <td className='px-6 py-5'>
                                        <div className='flex items-center justify-center gap-4'>
                                            <button
                                                onClick={() => onOpenDetails(provider)}
                                                className='flex items-center gap-2 px-3 py-1.5 bg-homefix-primary/5 text-homefix-primary hover:bg-homefix-primary hover:text-white rounded-lg transition-all duration-300'
                                            >
                                                <Eye className='w-3.5 h-3.5' />
                                                <span className='text-[10px] font-black uppercase tracking-widest'>Details</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="px-6 py-20 text-center">
                                        <p className="text-gray-400 font-black text-xs uppercase tracking-widest">No providers found</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProvidersList;
