import React, { useState, useEffect } from 'react';
import { Palette, Image as ImageIcon, CheckCircle, Info, ChevronLeft } from 'lucide-react';

const AddCategory = ({ onAddCategory, initialData, setCurrentView }) => {
    const [formData, setFormData] = useState({
        name: '',
        color: '#3B82F6',
        status: true,
        image: '',
        description: ''
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onAddCategory(formData);
    };

    return (
        <div className='max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500'>
            <div className='bg-homefix-bg rounded-2xl border border-homefix-secondary shadow-sm overflow-hidden'>
                <div className='p-5 border-b border-homefix-secondary bg-homefix-secondary/20 flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                        <div className='w-8 h-8 rounded-lg bg-homefix-primary flex items-center justify-center text-white'>
                            <Palette className='w-5 h-5' />
                        </div>
                        <div>
                            <h3 className='text-2xl font-black text-homefix-primary tracking-tight'>{initialData ? 'Update Category' : 'Create New Category'}</h3>
                            <p className='text-[10px] text-homefix-text/40 font-bold uppercase tracking-widest'>Enter category details below</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setCurrentView('categories')}
                        className='flex items-center gap-1 text-[11px] font-bold text-homefix-accent hover:text-homefix-primary transition-colors'
                    >
                        <ChevronLeft className='w-3.5 h-3.5' />
                        Back to List
                    </button>
                </div>

                <form onSubmit={handleSubmit} className='p-6 space-y-5'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-5'>
                        <div className='space-y-1.5'>
                            <label className='text-xs font-extra-bold text-homefix-accent uppercase tracking-widest px-1'>Category Name</label>
                            <input
                                required
                                type="text"
                                placeholder="e.g. Plumbing Services"
                                className="w-full bg-gray-50 px-5 py-4 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div className='space-y-1.5'>
                            <label className='text-xs font-extra-bold text-homefix-accent uppercase tracking-widest px-1'>Theme Color</label>
                            <div className='flex gap-2 items-center'>
                                <input
                                    type="color"
                                    className="w-10 h-10 bg-transparent rounded-lg cursor-pointer border-0 p-0"
                                    value={formData.color}
                                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                />
                                <input
                                    type="text"
                                    className="flex-1 bg-gray-50 px-5 py-4 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left font-mono"
                                    value={formData.color}
                                    onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className='col-span-2 space-y-1.5'>
                            <label className='text-xs font-extra-bold text-homefix-accent uppercase tracking-widest px-1'>Image URL</label>
                            <div className='relative'>
                                <ImageIcon className='absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-homefix-text/20' />
                                <input
                                    type="text"
                                    placeholder="https://example.com/image.png"
                                    className="w-full bg-gray-50 px-5 py-4 pl-11 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left"
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className='col-span-2 space-y-1.5'>
                            <label className='text-xs font-extra-bold text-homefix-accent uppercase tracking-widest px-1'>Description</label>
                            <textarea
                                rows="3"
                                placeholder="Brief description of the category..."
                                className="w-full bg-gray-50 px-5 py-4 outline-none rounded-2xl border border-gray-200 hover:border-homefix-primary/40 focus:border-homefix-accent focus:ring-1 focus:ring-homefix-accent text-homefix-text font-medium transition-all text-left resize-none"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            ></textarea>
                        </div>

                        <div className='col-span-2 p-4 bg-homefix-secondary/10 rounded-xl border border-homefix-secondary/20 flex items-center justify-between'>
                            <div className='flex items-center gap-3'>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${formData.status ? 'bg-homefix-success/20 text-homefix-success' : 'bg-homefix-alert/20 text-homefix-alert'}`}>
                                    <CheckCircle className='w-4 h-4' />
                                </div>
                                <div>
                                    <p className='text-[11px] font-bold text-homefix-text'>Category Status</p>
                                    <p className='text-[9px] text-homefix-text/40 font-bold uppercase'>{formData.status ? 'Currently Visible' : 'Hidden from Users'}</p>
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => setFormData({ ...formData, status: !formData.status })}
                                className={`w-12 h-6 rounded-full relative transition-colors ${formData.status ? 'bg-homefix-success' : 'bg-gray-300'}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${formData.status ? 'right-1' : 'left-1'}`}></div>
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-homefix-primary to-homefix-accent text-white py-4 px-6 rounded-2xl font-black text-sm shadow-xl shadow-homefix-accent/20 hover:scale-[1.01] active:scale-[0.99] transition-all"
                    >
                        {initialData ? 'Update Category' : 'Create Category'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddCategory;
