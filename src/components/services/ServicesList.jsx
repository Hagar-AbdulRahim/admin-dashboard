import React, { useState } from 'react';
import { ChevronsUpDown, Search, Trash2, Plus } from 'lucide-react';

const ServicesList = ({ services, categories, subcategories, onDeleteService, onEditService, onToggleStatus, setCurrentView }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('ALL');

    const getCategoryName = (catId) => categories?.find(c => c.id === catId)?.name || 'Unknown';
    const getSubcategoryName = (subId) => subcategories?.find(s => s.id === subId)?.name || 'Unknown';

    const filtered = services.filter(service => {
        const matchSearch = String(service.name).toLowerCase().includes(searchTerm.toLowerCase()) ||
            String(service.description || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchStatus = filterStatus === 'ALL' ||
            (filterStatus === 'ACTIVE' && service.status) ||
            (filterStatus === 'INACTIVE' && !service.status);
        return matchSearch && matchStatus;
    });

    return (
        <div className='space-y-6 animate-in fade-in duration-500'>
            {/* Top Header */}
            <div className='flex items-center justify-between'>
                <div className='bg-white border border-homefix-border rounded-xl px-8 py-4 shadow-sm'>
                    <h2 className='text-lg font-bold text-homefix-primary tracking-tight'>Service Management</h2>
                </div>
                <button
                    onClick={() => setCurrentView('add-service')}
                    className='flex items-center gap-2 bg-homefix-primary text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md active:scale-95'
                >
                    <Plus className='w-4 h-4' />
                    Add New Service
                </button>
            </div>

            {/* Filter Bar */}
            <div className='bg-white border border-homefix-border rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm'>
                <div className='flex items-center gap-4 flex-1'>
                    <div className='flex items-center relative group flex-1 max-w-md'>
                        <input
                            type='text'
                            placeholder='Search services...'
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className='w-full border-2 border-homefix-border rounded-xl pl-12 pr-4 py-3 text-sm outline-none focus:border-homefix-primary-dark focus:ring-4 focus:ring-homefix-primary-dark/5 transition-all text-left bg-gray-50/50'
                        />
                        <div className='absolute left-4 p-1 bg-gray-400/20 rounded-lg'>
                            <Search className='w-4 h-4 text-gray-500' />
                        </div>
                    </div>

                    <select
                        value={filterStatus}
                        onChange={e => setFilterStatus(e.target.value)}
                        className='bg-white border border-homefix-border text-homefix-text/60 text-xs font-bold uppercase tracking-widest rounded-xl px-6 py-3 outline-none focus:border-homefix-primary transition-colors'
                    >
                        <option value='ALL'>ALL Status</option>
                        <option value='ACTIVE'>Active</option>
                        <option value='INACTIVE'>Inactive</option>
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
                                    <div className='flex items-center gap-2 justify-center'>
                                        <ChevronsUpDown className='w-3 h-3 text-white/40' /> Category
                                    </div>
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10 text-center'>
                                    <div className='flex items-center gap-2 justify-center'>
                                        <ChevronsUpDown className='w-3 h-3 text-white/40' /> Sub Category
                                    </div>
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10 text-center'>
                                    <div className='flex items-center gap-2 justify-center'>
                                        <ChevronsUpDown className='w-3 h-3 text-white/40' /> Price
                                    </div>
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10 text-center'>
                                    <div className='flex items-center gap-2 justify-center'>
                                        <ChevronsUpDown className='w-3 h-3 text-white/40' /> Discount
                                    </div>
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10 text-center'>
                                    <div className='flex items-center gap-2 justify-center'>
                                        <ChevronsUpDown className='w-3 h-3 text-white/40' /> Commission
                                    </div>
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] border-r border-white/10 text-center'>
                                    <div className='flex items-center gap-2 justify-center'>
                                        <ChevronsUpDown className='w-3 h-3 text-white/40' /> Status
                                    </div>
                                </th>
                                <th className='px-6 py-6 font-black text-[10px] uppercase tracking-[0.2em] text-center'>
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-gray-100'>
                            {filtered.map((service, idx) => (
                                <tr key={service.id} className={`${idx % 2 === 1 ? 'bg-gray-50/50' : 'bg-white'} hover:bg-homefix-primary/5 transition-colors group`}>
                                    <td className='px-6 py-5 border-r border-gray-100'>
                                        <span className='text-xs text-homefix-text font-bold'>{service.name}</span>
                                    </td>
                                    <td className='px-6 py-5 text-center border-r border-gray-100'>
                                        <span className='px-3 py-1 bg-homefix-bg text-homefix-primary text-[9px] font-black uppercase tracking-widest rounded-lg border border-homefix-border'>
                                            {getCategoryName(service.categoryId)}
                                        </span>
                                    </td>
                                    <td className='px-6 py-5 text-center border-r border-gray-100'>
                                        <span className='px-3 py-1 bg-gray-50 text-gray-500 text-[9px] font-black uppercase tracking-widest rounded-lg border border-gray-200'>
                                            {getSubcategoryName(service.subcategoryId)}
                                        </span>
                                    </td>
                                    <td className='px-6 py-5 text-[11px] text-homefix-text font-bold text-center border-r border-gray-100'>
                                        {service.price} EGP
                                    </td>
                                    <td className='px-6 py-5 text-[11px] text-homefix-alert font-bold text-center border-r border-gray-100'>
                                        {service.discount}%
                                    </td>
                                    <td className='px-6 py-5 text-center border-r border-gray-100'>
                                        <div className='flex flex-col items-center gap-0.5'>
                                            <span className='text-[10px] text-homefix-text font-black'>{service.commissionValue}</span>
                                            <span className='text-[8px] text-gray-400 uppercase font-bold tracking-tighter'>{service.commissionType}</span>
                                        </div>
                                    </td>
                                    <td className='px-6 py-5 text-center border-r border-gray-100'>
                                        <div className="flex justify-center">
                                            <button
                                                onClick={() => onToggleStatus(service.id)}
                                                className={`relative inline-flex h-5 w-10 items-center rounded-full transition-all duration-300 focus:outline-none ${service.status ? 'bg-homefix-primary' : 'bg-gray-300'}`}
                                            >
                                                <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${service.status ? 'translate-x-5.5' : 'translate-x-1'}`} />
                                            </button>
                                        </div>
                                    </td>
                                    <td className='px-6 py-5'>
                                        <div className='flex items-center justify-center gap-4'>
                                            <button
                                                onClick={() => onEditService(service)}
                                                className='text-[11px] font-black text-homefix-primary hover:underline uppercase tracking-widest'
                                            >
                                                edit
                                            </button>
                                            <button
                                                onClick={() => {
                                                    if (window.confirm('Are you sure you want to delete this service?')) {
                                                        onDeleteService(service.id);
                                                    }
                                                }}
                                                className='p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors'
                                            >
                                                <Trash2 className='w-4 h-4' />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="px-6 py-20 text-center">
                                        <p className="text-gray-400 font-black text-xs uppercase tracking-widest">No services found</p>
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

export default ServicesList;
