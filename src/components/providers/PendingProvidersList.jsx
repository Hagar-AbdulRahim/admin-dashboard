import React, { useState } from 'react';
import { ChevronsUpDown, Search, Eye, CheckCircle, XCircle } from 'lucide-react';

const PendingProvidersList = ({ pendingProviders, onApprove, onReject, onViewDetails }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filtered = pendingProviders.filter(provider => {
        const fullName = `${provider.name || ''}`.toLowerCase();
        return fullName.includes(searchTerm.toLowerCase()) ||
            provider.contactNumber?.includes(searchTerm) ||
            provider.providerType?.toLowerCase().includes(searchTerm.toLowerCase());
    });

    return (
        <div className='space-y-6 animate-in fade-in duration-500'>
            {/* Top Header */}
            <div className='flex items-center justify-between'>
                <div className='bg-white border border-homefix-border rounded-xl px-8 py-4 shadow-sm'>
                    <h2 className='text-lg font-bold text-homefix-primary tracking-tight'>Pending Provider Requests</h2>
                </div>
            </div>

            {/* Filter Bar */}
            <div className='bg-white border border-homefix-border rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm'>
                <div className='flex items-center relative group flex-1 max-w-md'>
                    <input
                        type='text'
                        placeholder='Search pending providers...'
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className='w-full border-2 border-homefix-border rounded-xl pl-12 pr-4 py-3 text-sm outline-none focus:border-homefix-primary-dark focus:ring-4 focus:ring-homefix-primary-dark/5 transition-all text-left bg-gray-50/50'
                    />
                    <div className='absolute left-4 p-1 bg-gray-400/20 rounded-lg'>
                        <Search className='w-4 h-4 text-gray-500' />
                    </div>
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
                                    Status
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] text-center'>
                                    Actions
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
                                        {provider.services?.length || 0} Submitted
                                    </td>
                                    <td className='px-6 py-5 text-[11px] text-homefix-text/60 text-center font-bold border-r border-gray-100'>
                                        {provider.contactNumber}
                                    </td>
                                    <td className='px-6 py-5 text-center border-r border-gray-100'>
                                        <span className='px-3 py-1 bg-yellow-100 text-yellow-700 text-[9px] font-black uppercase tracking-widest rounded-lg border border-yellow-200'>
                                            PENDING
                                        </span>
                                    </td>
                                    <td className='px-6 py-5'>
                                        <div className='flex items-center justify-center gap-2'>
                                            <button
                                                onClick={() => onViewDetails(provider)}
                                                className='p-2 text-homefix-primary hover:bg-homefix-primary/10 rounded-lg transition-colors'
                                                title="View Details"
                                            >
                                                <Eye className='w-4 h-4' />
                                            </button>
                                            <button
                                                onClick={() => onApprove(provider.id)}
                                                className='p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors border border-green-100'
                                                title="Approve Provider"
                                            >
                                                <CheckCircle className='w-4 h-4' />
                                            </button>
                                            <button
                                                onClick={() => onReject(provider.id)}
                                                className='p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-red-100'
                                                title="Reject Provider"
                                            >
                                                <XCircle className='w-4 h-4' />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="px-6 py-20 text-center">
                                        <p className="text-gray-400 font-black text-xs uppercase tracking-widest">No pending requests</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className='bg-blue-50 border border-blue-100 rounded-xl p-4'>
                <p className='text-[10px] text-blue-700 font-bold uppercase tracking-wider leading-relaxed'>
                    💡 Tip: Provider accounts can be approved independently from service approval. You can approve a provider even if all their submitted services are rejected.
                </p>
            </div>
        </div>
    );
};

export default PendingProvidersList;
