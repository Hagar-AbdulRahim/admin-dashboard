import React, { useState } from 'react';
import { ChevronsUpDown, Search, Trash2, Plus } from 'lucide-react';

const CategoriesList = ({ categories, onDeleteCategory, onEditCategory, onToggleStatus, setCurrentView }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('ALL');
    const [bulkAction, setBulkAction] = useState('');

    const filtered = categories.filter(cat => {
        const matchSearch = String(cat.name).toLowerCase().includes(searchTerm.toLowerCase()) ||
            String(cat.description || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchStatus = filterStatus === 'ALL' ||
            (filterStatus === 'ACTIVE' && cat.status) ||
            (filterStatus === 'INACTIVE' && !cat.status);
        return matchSearch && matchStatus;
    });

    const handleBulkAction = () => {
        if (bulkAction === 'delete' && filtered.length > 0) {
            if (window.confirm(`Are you sure you want to delete ${filtered.length} categories?`)) {
                filtered.forEach(cat => onDeleteCategory(cat.id));
                setBulkAction('');
            }
        }
    };

    return (
        <div className='space-y-6 animate-in fade-in duration-500'>
            {/* Top Header */}
            <div className='flex items-center justify-between'>
                <div className='bg-white border border-homefix-border rounded-xl px-8 py-4 shadow-sm'>
                    <h2 className='text-lg font-bold text-homefix-primary tracking-tight'>Category Management</h2>
                </div>
                <button
                    onClick={() => setCurrentView('add-category')}
                    className='flex items-center gap-2 bg-homefix-primary text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md active:scale-95'
                >
                    <Plus className='w-4 h-4' />
                    Add New Category
                </button>
            </div>

            {/* Filter Bar */}
            <div className='bg-white border border-homefix-border rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm'>
                <div></div>

                <div className='flex items-center gap-4'>
                    <select
                        value={filterStatus}
                        onChange={e => setFilterStatus(e.target.value)}
                        className='bg-white border border-homefix-border text-homefix-text/60 text-sm rounded-xl px-6 py-3 outline-none focus:border-homefix-primary transition-colors'
                    >
                        <option value='ALL'>ALL Status</option>
                        <option value='ACTIVE'>Active</option>
                        <option value='INACTIVE'>Inactive</option>
                    </select>
                    <div className='flex items-center relative group'>
                        <input
                            type='text'
                            placeholder='Search categories...'
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className='border border-homefix-border rounded-xl pl-12 pr-4 py-3 text-sm outline-none w-72 focus:border-homefix-primary focus:ring-4 focus:ring-homefix-primary/5 transition-all'
                        />
                        <Search className='w-5 h-5 text-homefix-text/20 absolute left-4 group-focus-within:text-homefix-primary transition-colors' />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className='bg-white border border-homefix-border rounded-2xl overflow-hidden shadow-premium'>
                <div className="overflow-x-auto">
                    <table className='w-full text-left'>
                        <thead>
                            <tr className='bg-homefix-primary text-white'>
                                <th className='px-6 py-5 font-bold text-xs uppercase tracking-wider'>
                                    <div className='flex items-center gap-2 cursor-pointer'>
                                        <ChevronsUpDown className='w-3 h-3' /> Name
                                    </div>
                                </th>
                                <th className='px-6 py-5 font-bold text-xs uppercase tracking-wider text-center'>
                                    <div className='flex items-center gap-2 cursor-pointer justify-center'>
                                        <ChevronsUpDown className='w-3 h-3' /> Description
                                    </div>
                                </th>
                                <th className='px-6 py-5 font-bold text-xs uppercase tracking-wider text-center'>
                                    <div className='flex items-center gap-2 cursor-pointer justify-center'>
                                        <ChevronsUpDown className='w-3 h-3' /> Select Category
                                    </div>
                                </th>
                                <th className='px-6 py-5 font-bold text-xs uppercase tracking-wider text-center'>
                                    <div className='flex items-center gap-2 cursor-pointer justify-center'>
                                        <ChevronsUpDown className='w-3 h-3' /> Status
                                    </div>
                                </th>
                                <th className='px-6 py-5 font-bold text-xs uppercase tracking-wider text-center'>
                                    Action
                                </th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-gray-100'>
                            {filtered.map((cat, idx) => (
                                <tr key={cat.id} className={`${idx % 2 === 1 ? 'bg-homefix-bg/30' : 'bg-white'} hover:bg-homefix-primary/5 transition-colors group`}>
                                    <td className='px-6 py-5 text-sm text-homefix-text font-bold'>{cat.name}</td>
                                    <td className='px-6 py-5 text-sm text-gray-500 text-center'>{cat.description || '-'}</td>
                                    <td className='px-6 py-5 text-sm text-center'>
                                        <span className='px-3 py-1 bg-homefix-bg text-homefix-primary text-[10px] font-bold uppercase tracking-widest rounded-lg border border-homefix-border'>
                                            Programing
                                        </span>
                                    </td>
                                    <td className='px-6 py-5 text-center'>
                                        <div className="flex justify-center">
                                            <button
                                                onClick={() => onToggleStatus(cat.id)}
                                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-300 focus:outline-none ${cat.status ? 'bg-homefix-success' : 'bg-gray-300'}`}
                                            >
                                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${cat.status ? 'translate-x-6' : 'translate-x-1'}`} />
                                            </button>
                                        </div>
                                    </td>
                                    <td className='px-6 py-5'>
                                        <div className='flex items-center justify-center gap-3'>
                                            <button
                                                onClick={() => onEditCategory(cat)}
                                                className='p-2 bg-blue-50 text-homefix-accent rounded-lg hover:bg-homefix-accent hover:text-white transition-all transform hover:scale-110 shadow-sm'
                                                title="Edit"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                                            </button>
                                            <button
                                                onClick={() => {
                                                    if (window.confirm('Are you sure you want to delete this category?')) {
                                                        onDeleteCategory(cat.id);
                                                    }
                                                }}
                                                className='p-2 bg-homefix-primary text-white rounded-lg shadow-sm'
                                                title="Delete"
                                            >
                                                <Trash2 className='w-4 h-4' />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-20 text-center">
                                        <p className="text-gray-400 font-medium">No categories found matching your search</p>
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

export default CategoriesList;
