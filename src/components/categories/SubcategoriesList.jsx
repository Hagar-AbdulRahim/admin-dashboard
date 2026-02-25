import React, { useState } from 'react';
import { ChevronsUpDown, Search, Trash2, Plus } from 'lucide-react';

const SubcategoriesList = ({ subcategories, categories, onDeleteSubcategory, onEditSubcategory, onToggleStatus, setCurrentView }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('ALL');
    const [filterCategory, setFilterCategory] = useState('ALL');
    const [bulkAction, setBulkAction] = useState('');

    const getCategoryName = (catId) => {
        const cat = categories?.find(c => c.id === catId);
        return cat ? cat.name : 'Unknown';
    };

    const getCategoryColor = (catId) => {
        const cat = categories?.find(c => c.id === catId);
        return cat?.color || '#1E3A8A';
    };

    const filtered = subcategories.filter(sub => {
        const matchSearch = String(sub.name).toLowerCase().includes(searchTerm.toLowerCase()) ||
            String(sub.description || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchStatus = filterStatus === 'ALL' ||
            (filterStatus === 'ACTIVE' && sub.status) ||
            (filterStatus === 'INACTIVE' && !sub.status);
        const matchCategory = filterCategory === 'ALL' || sub.categoryId === Number(filterCategory);
        return matchSearch && matchStatus && matchCategory;
    });

    const handleBulkAction = () => {
        if (bulkAction === 'delete' && filtered.length > 0) {
            if (window.confirm(`Are you sure you want to delete ${filtered.length} sub-categories?`)) {
                filtered.forEach(sub => onDeleteSubcategory(sub.id));
                setBulkAction('');
            }
        }
    };

    return (
        <div className='space-y-6 animate-in fade-in duration-500'>
            <div className='flex items-center justify-between'>
                <div className='bg-white border border-homefix-border rounded-xl px-8 py-4 shadow-sm'>
                    <h2 className='text-lg font-bold text-homefix-primary tracking-tight'>Sub Category Management</h2>
                </div>
                <button
                    onClick={() => setCurrentView('add-subcategory')}
                    className='flex items-center gap-2 bg-homefix-primary text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md active:scale-95'
                >
                    <Plus className='w-4 h-4' />
                    Add New Sub Category
                </button>
            </div>

            <div className='bg-white border border-homefix-border rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm'>
                <div className='flex flex-wrap items-center gap-4'>
                    <select
                        value={filterCategory}
                        onChange={e => setFilterCategory(e.target.value)}
                        className='bg-white border border-homefix-border text-homefix-text text-sm rounded-xl px-6 py-3 outline-none focus:border-homefix-primary transition-colors'
                    >
                        <option value='ALL'>ALL Categories</option>
                        {categories?.map(c => (
                            <option key={c.id} value={c.id}>
                                <span className='flex items-center gap-2'>
                                    <span className='w-3 h-3 rounded-full' style={{ backgroundColor: c.color }}></span>
                                    {c.name}
                                </span>
                            </option>
                        ))}
                    </select>
                    <select
                        value={filterStatus}
                        onChange={e => setFilterStatus(e.target.value)}
                        className='bg-white border border-homefix-border text-homefix-text text-sm rounded-xl px-6 py-3 outline-none focus:border-homefix-primary transition-colors'
                    >
                        <option value='ALL'>ALL Status</option>
                        <option value='ACTIVE'>Active</option>
                        <option value='INACTIVE'>Inactive</option>
                    </select>
                </div>

                <div className='flex items-center relative group'>
                    <input
                        type='text'
                        placeholder='Search subcategories...'
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className='border border-homefix-border rounded-xl pl-12 pr-4 py-3 text-sm outline-none w-72 focus:border-homefix-primary focus:ring-4 focus:ring-homefix-primary/5 transition-all'
                    />
                    <Search className='w-5 h-5 text-homefix-text/20 absolute left-4 group-focus-within:text-homefix-primary transition-colors' />
                </div>
            </div>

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
                                        <ChevronsUpDown className='w-3 h-3 text-white/40' /> Description
                                    </div>
                                </th>
                                <th className='px-6 py-5 font-bold text-xs uppercase tracking-wider text-center'>
                                    <div className='flex items-center gap-2 cursor-pointer justify-center'>
                                        <ChevronsUpDown className='w-3 h-3' /> Category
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
                            {filtered.map((sub, idx) => (
                                <tr key={sub.id} className={`${idx % 2 === 1 ? 'bg-homefix-bg/30' : 'bg-white'} hover:bg-homefix-primary/5 transition-colors group`}>
                                    <td className='px-6 py-5 text-sm text-homefix-text font-bold'>{sub.name}</td>
                                    <td className='px-6 py-5 text-sm text-gray-500 text-center'>{sub.description || '-'}</td>
                                    <td className='px-6 py-5 text-sm text-center'>
                                        <span 
                                            className='inline-flex items-center gap-2 px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-lg border'
                                            style={{ 
                                                backgroundColor: `${getCategoryColor(sub.categoryId)}15`,
                                                borderColor: getCategoryColor(sub.categoryId),
                                                color: getCategoryColor(sub.categoryId)
                                            }}
                                        >
                                            <span className='w-2 h-2 rounded-full' style={{ backgroundColor: getCategoryColor(sub.categoryId) }}></span>
                                            {getCategoryName(sub.categoryId)}
                                        </span>
                                    </td>
                                    <td className='px-6 py-5 text-center'>
                                        <div className="flex justify-center">
                                            <button
                                                onClick={() => onToggleStatus(sub.id)}
                                                className={`relative inline-flex h-5 w-10 items-center rounded-full transition-all duration-300 focus:outline-none ${sub.status ? 'bg-homefix-primary' : 'bg-gray-300'}`}
                                            >
                                                <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${sub.status ? 'translate-x-5.5' : 'translate-x-1'}`} />
                                            </button>
                                        </div>
                                    </td>
                                    <td className='px-6 py-5'>
                                        <div className='flex items-center justify-center gap-4'>
                                            <button
                                                onClick={() => onEditSubcategory(sub)}
                                                className='text-[11px] font-black text-homefix-primary hover:underline uppercase tracking-widest'
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                                            </button>
                                            <button
                                                onClick={() => {
                                                    if (window.confirm('Are you sure you want to delete this sub-category?')) {
                                                        onDeleteSubcategory(sub.id);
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
                                    <td colSpan="5" className="px-6 py-20 text-center">
                                        <p className="text-gray-400 font-black text-xs uppercase tracking-widest">No results found</p>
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

export default SubcategoriesList;
