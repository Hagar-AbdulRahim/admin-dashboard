import React, { useState, useEffect } from 'react';
import { Layers, CheckCircle, ChevronLeft } from 'lucide-react';

const AddSubcategory = ({ onAddSubcategory, categories, initialData, setCurrentView }) => {
    const [formData, setFormData] = useState({
        name: '',
        categoryId: '',
        status: true,
        description: ''
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else if (categories.length > 0 && !formData.categoryId) {
            setFormData(prev => ({ ...prev, categoryId: categories[0].id }));
        }
    }, [initialData, categories]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.categoryId) {
            alert('Please select a parent category');
            return;
        }
        onAddSubcategory(formData);
    };

    return (
        <div className='max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500'>
            <div className='bg-homefix-bg rounded-2xl border border-homefix-secondary shadow-sm overflow-hidden'>
                <div className='p-5 border-b border-homefix-secondary bg-homefix-secondary/20 flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                        <div className='w-8 h-8 rounded-lg bg-homefix-primary flex items-center justify-center text-white'>
                            <Layers className='w-5 h-5' />
                        </div>
                        <div>
                            <h3 className='text-2xl font-black text-homefix-primary tracking-tight'>{initialData ? 'Update Sub-Category' : 'Create Sub-Category'}</h3>
                            <p className='text-[10px] text-homefix-text/40 font-bold uppercase tracking-widest'>Link to parent category</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setCurrentView('subcategories')}
                        className='flex items-center gap-1 text-[11px] font-bold text-homefix-accent hover:text-homefix-primary transition-colors'
                    >
                        <ChevronLeft className='w-3.5 h-3.5' />
                        Back to List
                    </button>
                </div>

                <form onSubmit={handleSubmit} className='p-6 space-y-5'>
                    <div className='space-y-1.5'>
                        <label className='text-xs font-extra-bold text-homefix-accent uppercase tracking-widest px-1'>Parent Category</label>
                        <select
                            required
                            className="w-full bg-gray-50 px-5 py-4 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium appearance-none transition-all"
                            value={formData.categoryId}
                            onChange={(e) => setFormData({ ...formData, categoryId: parseInt(e.target.value) })}
                        >
                            <option value="" disabled>Select a category</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className='space-y-1.5'>
                        <label className='text-xs font-extra-bold text-homefix-accent uppercase tracking-widest px-1'>Sub-Category Name</label>
                        <input
                            required
                            type="text"
                            placeholder="e.g. Kitchen Pipe Repair"
                            className="w-full bg-gray-50 px-5 py-4 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className='space-y-1.5'>
                        <label className='text-xs font-extra-bold text-homefix-accent uppercase tracking-widest px-1'>Description</label>
                        <textarea
                            rows="3"
                            placeholder="Brief description of this sub-category..."
                            className="w-full bg-gray-50 px-5 py-4 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left resize-none"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        ></textarea>
                    </div>

                    <div className='p-4 bg-homefix-secondary/10 rounded-xl border border-homefix-secondary/20 flex items-center justify-between'>
                        <div className='flex items-center gap-3'>
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${formData.status ? 'bg-homefix-success/20 text-homefix-success' : 'bg-homefix-alert/20 text-homefix-alert'}`}>
                                <CheckCircle className='w-4 h-4' />
                            </div>
                            <div>
                                <p className='text-[11px] font-bold text-homefix-text'>Sub-Category Status</p>
                                <p className='text-[9px] text-homefix-text/40 font-bold uppercase'>{formData.status ? 'Active' : 'Inactive'}</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setFormData({ ...formData, status: !formData.status })}
                            className={`w-10 h-5 rounded-full relative transition-colors ${formData.status ? 'bg-homefix-success' : 'bg-gray-300'}`}
                        >
                            <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${formData.status ? 'right-0.5' : 'left-0.5'}`}></div>
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-homefix-primary to-homefix-accent text-white py-4 px-6 rounded-2xl font-black text-sm shadow-xl shadow-homefix-accent/20 hover:scale-[1.01] active:scale-[0.99] transition-all"
                    >
                        {initialData ? 'Update Sub-Category' : 'Create Sub-Category'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddSubcategory;
