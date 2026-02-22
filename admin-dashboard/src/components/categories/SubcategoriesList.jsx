import React, { useState } from 'react';
import { Search, Edit2, Trash2, Layers } from 'lucide-react';

const SubcategoriesList = ({ subcategories, categories, onDeleteSubcategory, onEditSubcategory, onToggleStatus }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSubcategories = subcategories.filter(sub =>
        sub.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getCategoryName = (id) => {
        return categories.find(c => c.id === id)?.name || 'Unknown';
    };

    const handleDelete = (sub) => {
        // Placeholder for service check
        if (window.confirm(`Are you sure you want to delete sub-category "${sub.name}"?`)) {
            onDeleteSubcategory(sub.id);
        }
    };

    return (
        <div className='space-y-4'>
            <div className='flex flex-col md:flex-row md:items-center justify-between gap-3 bg-homefix-bg p-5 rounded-2xl border border-homefix-secondary shadow-sm'>
                <div className='relative flex-1 max-w-md'>
                    <Search className='absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-homefix-text/30' />
                    <input
                        type="text"
                        placeholder="Search sub-categories..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-gray-50 px-4 py-3 pl-11 outline-none rounded-xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-xs"
                    />
                </div>
                <div className='flex items-center gap-2 text-[10px] font-bold text-homefix-text/40 px-2'>
                    <span>{filteredSubcategories.length} Sub-Categories Found</span>
                </div>
            </div>

            <div className='bg-homefix-bg rounded-2xl border border-homefix-secondary shadow-sm overflow-hidden'>
                <div className='overflow-x-auto'>
                    <table className='w-full'>
                        <thead>
                            <tr className='bg-homefix-secondary/50 border-b border-homefix-secondary'>
                                <th className='px-6 py-4 text-left text-[11px] font-bold text-homefix-text/40 uppercase tracking-widest'>Name</th>
                                <th className='px-6 py-4 text-left text-[11px] font-bold text-homefix-text/40 uppercase tracking-widest'>Parent Category</th>
                                <th className='px-6 py-4 text-left text-[11px] font-bold text-homefix-text/40 uppercase tracking-widest'>Status</th>
                                <th className='px-6 py-4 text-right text-[11px] font-bold text-homefix-text/40 uppercase tracking-widest'>Action</th>
                            </tr>
                        </thead>
                        <tbody className='divide-y divide-homefix-secondary/50'>
                            {filteredSubcategories.map((sub) => (
                                <tr key={sub.id} className='hover:bg-homefix-secondary/30 transition-colors group'>
                                    <td className='px-6 py-4'>
                                        <span className='text-xs font-bold text-homefix-text'>{sub.name}</span>
                                    </td>
                                    <td className='px-6 py-4'>
                                        <span className='inline-flex items-center px-2 py-0.5 rounded bg-homefix-primary/5 text-homefix-primary text-[10px] font-bold'>
                                            {getCategoryName(sub.categoryId)}
                                        </span>
                                    </td>
                                    <td className='px-6 py-4'>
                                        <button
                                            onClick={() => onToggleStatus(sub.id)}
                                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase border ${sub.status
                                                    ? 'bg-homefix-success/10 text-homefix-success border-homefix-success/20'
                                                    : 'bg-homefix-alert/10 text-homefix-alert border-homefix-alert/20'
                                                }`}
                                        >
                                            {sub.status ? 'Active' : 'Inactive'}
                                        </button>
                                    </td>
                                    <td className='px-6 py-4 text-right'>
                                        <div className='flex justify-end items-center gap-1.5'>
                                            <button
                                                onClick={() => onEditSubcategory(sub)}
                                                className='p-1.5 text-homefix-text/30 hover:text-homefix-primary hover:bg-homefix-primary/5 rounded-lg transition-all-300'
                                            >
                                                <Edit2 className='w-3.5 h-3.5' />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(sub)}
                                                className='p-1.5 text-homefix-text/30 hover:text-homefix-alert hover:bg-homefix-alert/5 rounded-lg transition-all-300'
                                            >
                                                <Trash2 className='w-3.5 h-3.5' />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SubcategoriesList;
