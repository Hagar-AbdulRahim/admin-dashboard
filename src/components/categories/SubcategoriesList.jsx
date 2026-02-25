import React, { useState } from 'react';
import { ChevronsUpDown, Search, Trash2, Plus } from 'lucide-react';

const SubcategoriesList = ({ subcategories, categories, onDeleteSubcategory, onEditSubcategory, onToggleStatus, setCurrentView }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('ALL');
    const [filterCategory, setFilterCategory] = useState('ALL');
    const [bulkAction, setBulkAction] = useState('');

    const getCategoryName = (catId) => categories?.find(c => c.id === catId)?.name || 'Unknown';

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
            {/* Top Header */}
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

            {/* Filter Bar */}
            <div className='bg-white border border-homefix-border rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm'>
                <div></div>

                <div className='flex flex-wrap items-center gap-4'>
                    <select
                        value={filterCategory}
                        onChange={e => setFilterCategory(e.target.value)}
                        className='bg-white border border-gray-200 text-gray-600 text-sm rounded-lg px-6 py-2.5 outline-none focus:border-homefix-primary transition-colors'
                    >
                        <option value='ALL'>ALL Categories</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className='bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-premium'>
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
                            {filtered.map((sub, idx) => (
                                <tr key={sub.id} className={`${idx % 2 === 1 ? 'bg-homefix-bg/30' : 'bg-white'} hover:bg-homefix-primary/5 transition-colors group`}>
                                    <td className='px-6 py-5 text-sm text-gray-800 font-bold'>{sub.name}</td>
                                    <td className='px-6 py-5 text-sm text-gray-500 text-center'>{sub.description || '-'}</td>
                                    <td className='px-6 py-5 text-sm text-gray-500 text-center font-medium'>{getCategoryName(sub.categoryId)}</td>
                                    <td className='px-6 py-5 text-center'>
                                        <div className="flex justify-center">
                                            <button
                                                onClick={() => onToggleStatus(sub.id)}
                                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-300 focus:outline-none ${sub.status ? 'bg-homefix-success' : 'bg-gray-300'}`}
                                            >
                                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${sub.status ? 'translate-x-6' : 'translate-x-1'}`} />
                                            </button>
                                        </div>
                                    </td>
                                    <td className='px-6 py-5'>
                                        <div className='flex items-center justify-center gap-3'>
                                            <button
                                                onClick={() => onEditSubcategory(sub)}
                                                className='p-2 bg-blue-50 text-homefix-accent rounded-lg hover:bg-homefix-accent hover:text-white transition-all transform hover:scale-110 shadow-sm'
                                                title="Edit"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path></svg>
                                            </button>
                                            <button
                                                onClick={() => {
                                                    if (window.confirm('Are you sure you want to delete this sub-category?')) {
                                                        onDeleteSubcategory(sub.id);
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
                                        <p className="text-gray-400 font-medium">No sub-categories found matching your criteria</p>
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
