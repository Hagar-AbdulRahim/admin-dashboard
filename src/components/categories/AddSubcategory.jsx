import React, { useState, useEffect } from 'react';
import { ChevronLeft, Upload, X, Image as ImageIcon } from 'lucide-react';

const AddSubcategory = ({ onAddSubcategory, categories, initialData, setCurrentView }) => {
    const [formData, setFormData] = useState({
        name: '',
        categoryId: '',
        status: true,
        description: '',
        image: '',
        imagePreview: null
    });

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...initialData,
                imagePreview: initialData.image || null
            });
        } else if (categories.length > 0 && !formData.categoryId) {
            setFormData(prev => ({ ...prev, categoryId: categories[0].id }));
        }
    }, [initialData, categories]);

    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Subcategory name is required';
        if (!formData.categoryId) newErrors.categoryId = 'Category is required';
        if (!formData.description.trim()) newErrors.description = 'Description is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            onAddSubcategory(formData);
        }
    };

    const inputClass = (fieldName) => `w-full bg-white px-6 py-3.5 rounded-lg border-2 ${errors[fieldName] ? 'border-red-500' : 'border-gray-200'} focus:border-gray-400 transition-all text-homefix-text outline-none cursor-text focus:ring-4 focus:ring-gray-100 shadow-sm`;
    const labelClass = "text-[10px] font-black text-homefix-primary uppercase tracking-widest block mb-2 px-1";

    return (
        <div className='space-y-6' dir="ltr">
            {/* Top Header */}
            <div className='flex items-center justify-between'>
                <div className='bg-white border border-homefix-border rounded-xl px-8 py-3 shadow-sm'>
                    <h2 className='text-lg font-bold text-homefix-primary tracking-tight'>{initialData ? 'Update Sub Category' : 'Add New Sub Category'}</h2>
                </div>
                <button
                    onClick={() => setCurrentView('subcategories')}
                    className='flex items-center gap-2 bg-homefix-primary text-white px-6 py-3 rounded-xl text-xs font-black hover:bg-homefix-primary/90 transition-all uppercase tracking-widest shadow-md active:scale-95'
                >
                    <ChevronLeft className='w-4 h-4' />
                    BACK
                </button>
            </div>

            {/* Form Card */}
            <div className='bg-white border border-homefix-border rounded-2xl p-10 shadow-premium'>
                <form onSubmit={handleSubmit} className='space-y-8 text-left'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                        <div className='space-y-1'>
                            <label className={labelClass}>
                                Sub category Name <span className='text-homefix-alert'>*</span>
                            </label>
                            <input
                                type="text"
                                placeholder="Sub Category Name"
                                className={inputClass('name')}
                                value={formData.name}
                                onChange={(e) => {
                                    setFormData({ ...formData, name: e.target.value });
                                    if (errors.name) setErrors({ ...errors, name: '' });
                                }}
                                dir="ltr"
                            />
                            {errors.name && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.name}</p>}
                        </div>

                        <div className='space-y-1'>
                            <label className={labelClass}>
                                Category <span className='text-homefix-alert'>*</span>
                            </label>
                            <select
                                className={`${inputClass('categoryId')} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%22%20fill%3D%22none%22%20stroke%3D%22%231E3A8A%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_1.5rem_center] bg-no-repeat cursor-pointer text-xs font-bold uppercase`}
                                value={formData.categoryId}
                                onChange={(e) => {
                                    setFormData({ ...formData, categoryId: parseInt(e.target.value) });
                                    if (errors.categoryId) setErrors({ ...errors, categoryId: '' });
                                }}
                                dir="ltr"
                            >
                                <option value="">Select Category</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                            {errors.categoryId && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.categoryId}</p>}
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                        <div className='space-y-1'>
                            <label className={labelClass}>
                                Status <span className='text-homefix-alert'>*</span>
                            </label>
                            <select
                                className={`${inputClass('status')} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%22%20fill%3D%22none%22%20stroke%3D%22%231E3A8A%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_1.5rem_center] bg-no-repeat cursor-pointer text-xs font-bold uppercase`}
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value === 'true' })}
                                dir="ltr"
                            >
                                <option value="true">Active</option>
                                <option value="false">Inactive</option>
                            </select>
                        </div>

                        <div className='space-y-1'>
                            <label className={labelClass}>
                                Subcategory Image
                            </label>
                            <div className='flex flex-col gap-4'>
                                <label className="w-full bg-white px-6 py-3.5 rounded-xl border-2 border-homefix-border flex items-center justify-between cursor-pointer hover:border-homefix-primary transition-all group">
                                    <span className='text-gray-400 text-xs font-bold uppercase tracking-widest'>
                                        {formData.image ? (typeof formData.image === 'string' ? 'Current Image' : formData.image.name) : 'Click to upload category image'}
                                    </span>
                                    <Upload className='w-5 h-5 text-homefix-primary group-hover:scale-110 transition-transform' />
                                    <input
                                        type='file'
                                        className='hidden'
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files[0];
                                            if (file) {
                                                const reader = new FileReader();
                                                reader.onloadend = () => {
                                                    setFormData({ ...formData, image: file, imagePreview: reader.result });
                                                };
                                                reader.readAsDataURL(file);
                                            }
                                        }}
                                    />
                                </label>

                                {formData.imagePreview && (
                                    <div className='relative w-32 h-32 rounded-2xl overflow-hidden border-2 border-homefix-border group shadow-md'>
                                        <img
                                            src={formData.imagePreview}
                                            alt="Preview"
                                            className='w-full h-full object-cover'
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setFormData({ ...formData, image: '', imagePreview: null })}
                                            className='absolute top-2 right-2 p-1.5 bg-homefix-alert text-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity'
                                        >
                                            <X className='w-4 h-4' />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className='space-y-1'>
                        <label className={labelClass}>
                            Description <span className='text-homefix-alert'>*</span>
                        </label>
                        <textarea
                            rows="4"
                            placeholder="Detailed description..."
                            className={`${inputClass('description')} resize-none`}
                            value={formData.description}
                            onChange={(e) => {
                                setFormData({ ...formData, description: e.target.value });
                                if (errors.description) setErrors({ ...errors, description: '' });
                            }}
                            dir="ltr"
                        ></textarea>
                        {errors.description && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.description}</p>}
                    </div>

                    <div className='flex justify-end pt-4'>
                        <button
                            type="submit"
                            className="bg-homefix-primary text-white px-12 py-3.5 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-homefix-primary/90 transition-all shadow-xl active:scale-95"
                        >
                            {initialData ? 'Update' : 'Save'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddSubcategory;
