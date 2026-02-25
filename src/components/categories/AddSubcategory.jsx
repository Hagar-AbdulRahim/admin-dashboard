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

    const inputClass = (fieldName) => `w-full bg-white px-6 py-3.5 outline-none rounded-lg border ${errors[fieldName] ? 'border-red-500' : 'border-gray-300'} focus:border-black transition-all text-gray-600 text-left cursor-text`;

    return (
        <div className='space-y-6' dir="ltr">
            {/* Top Header */}
            <div className='flex items-center justify-between'>
                <div className='bg-white border border-gray-200 rounded-lg px-8 py-3 shadow-sm'>
                    <h2 className='text-lg font-medium text-gray-800'>{initialData ? 'Update Sub Category' : 'Add New Sup Category'}</h2>
                </div>
                <button
                    onClick={() => setCurrentView('subcategories')}
                    className='flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors uppercase'
                >
                    <ChevronLeft className='w-4 h-4' />
                    BACK
                </button>
            </div>

            {/* Form Card */}
            <div className='bg-white border border-gray-200 rounded-xl p-10 shadow-sm'>
                <form onSubmit={handleSubmit} className='space-y-8 text-left'>
                    <div className='space-y-2'>
                        <label className='text-base font-semibold text-gray-700 flex items-center gap-1'>
                            Sub category Name <span className='text-red-500'>*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="sub category name"
                            className={inputClass('name')}
                            value={formData.name}
                            onChange={(e) => {
                                setFormData({ ...formData, name: e.target.value });
                                if (errors.name) setErrors({ ...errors, name: '' });
                            }}
                            dir="ltr"
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div className='space-y-2'>
                        <label className='text-base font-semibold text-gray-700 flex items-center gap-1'>
                            Category <span className='text-red-500'>*</span>
                        </label>
                        <select
                            className={`${inputClass('categoryId')} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%236B7280%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_1.5rem_center] bg-no-repeat text-left cursor-default`}
                            value={formData.categoryId}
                            onChange={(e) => {
                                setFormData({ ...formData, categoryId: parseInt(e.target.value) });
                                if (errors.categoryId) setErrors({ ...errors, categoryId: '' });
                            }}
                            dir="ltr"
                        >
                            <option value="">Category</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                        {errors.categoryId && <p className="text-red-500 text-sm mt-1">{errors.categoryId}</p>}
                    </div>

                    <div className='space-y-2'>
                        <label className='text-base font-semibold text-gray-700 flex items-center gap-1'>
                            Subcategory Image
                        </label>
                        <div className='flex flex-col gap-4'>
                            <label className="w-full bg-white px-6 py-3.5 rounded-lg border border-gray-300 flex items-center justify-between cursor-pointer hover:border-black transition-all group">
                                <span className='text-gray-400 text-sm'>
                                    {formData.image ? (typeof formData.image === 'string' ? 'Current Image' : formData.image.name) : 'Click to upload subcategory image'}
                                </span>
                                <Upload className='w-5 h-5 text-gray-400 group-hover:text-black transition-colors' />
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
                                <div className='relative w-32 h-32 rounded-lg overflow-hidden border border-gray-200 group'>
                                    <img
                                        src={formData.imagePreview}
                                        alt="Preview"
                                        className='w-full h-full object-cover'
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setFormData({ ...formData, image: '', imagePreview: null })}
                                        className='absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity'
                                    >
                                        <X className='w-3 h-3' />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className='space-y-2'>
                        <label className='text-base font-semibold text-gray-700 flex items-center gap-1'>
                            Status <span className='text-red-500'>*</span>
                        </label>
                        <select
                            className="w-full bg-white px-6 py-3.5 outline-none rounded-lg border border-gray-300 focus:border-black transition-all text-gray-600 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%22%20fill%3D%22none%22%20stroke%3D%22%236B7280%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_1.5rem_center] bg-no-repeat text-left cursor-default"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value === 'true' })}
                            dir="ltr"
                        >
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                        </select>
                    </div>

                    <div className='space-y-2'>
                        <label className='text-base font-semibold text-gray-700 flex items-center gap-1'>
                            Description <span className='text-red-500'>*</span>
                        </label>
                        <textarea
                            rows="4"
                            placeholder="Description"
                            className={`w-full bg-white px-6 py-3.5 outline-none rounded-lg border ${errors.description ? 'border-red-500' : 'border-gray-300'} focus:border-black transition-all text-gray-600 resize-none text-left cursor-text`}
                            value={formData.description}
                            onChange={(e) => {
                                setFormData({ ...formData, description: e.target.value });
                                if (errors.description) setErrors({ ...errors, description: '' });
                            }}
                            dir="ltr"
                        ></textarea>
                        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                    </div>

                    <div className='flex justify-end pt-4'>
                        <button
                            type="submit"
                            className="bg-black text-white px-12 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors uppercase tracking-wider shadow-md"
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
