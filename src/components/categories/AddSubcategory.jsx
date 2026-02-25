import React, { useState, useEffect } from 'react';
import { ChevronLeft, Upload, X } from 'lucide-react';

const AddSubcategory = ({ onAddSubcategory, categories, initialData, setCurrentView, setEditingSubcategory }) => {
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
                categoryId: initialData.categoryId || initialData.category_id,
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
            onAddSubcategory({
                ...formData,
                id: initialData?.id,
                categoryId: Number(formData.categoryId)
            });
        }
    };

    const handleCancel = () => {
        if (setEditingSubcategory) {
            setEditingSubcategory(null);
        }
        setCurrentView('subcategories');
    };

    const inputClass = (fieldName) => `w-full bg-white px-6 py-3.5 outline-none rounded-lg border ${errors[fieldName] ? 'border-red-500' : 'border-gray-300'} focus:border-homefix-primary transition-all text-gray-600 text-left cursor-text`;

    const getCategoryColor = (catId) => {
        const cat = categories?.find(c => c.id === Number(catId));
        return cat?.color || '#1E3A8A';
    };

    return (
        <div className='space-y-6' dir="ltr">
            <div className='flex items-center justify-between'>
                <div className='bg-white border border-homefix-border rounded-xl px-8 py-4 shadow-sm'>
                    <h2 className='text-lg font-bold text-homefix-primary tracking-tight'>{initialData ? 'Update Sub Category' : 'Add New Sub Category'}</h2>
                </div>
                <button
                    onClick={handleCancel}
                    className='flex items-center gap-2 bg-homefix-primary text-white px-6 py-3 rounded-xl text-sm font-bold shadow-md active:scale-95'
                >
                    <ChevronLeft className='w-4 h-4' />
                    BACK
                </button>
            </div>

            <div className='bg-white border border-homefix-border rounded-2xl p-10 shadow-premium'>
                <form onSubmit={handleSubmit} className='space-y-8 text-left'>
                    <div className='space-y-2'>
                        <label className='text-base font-semibold text-homefix-text flex items-center gap-1'>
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
                        <label className='text-base font-semibold text-homefix-text flex items-center gap-1'>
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
                            <option value="">Select Category</option>
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                        {errors.categoryId && <p className="text-red-500 text-sm mt-1">{errors.categoryId}</p>}
                        {formData.categoryId && (
                            <div className='flex items-center gap-2 mt-2'>
                                <span className='text-sm text-gray-500'>Preview:</span>
                                <span 
                                    className='inline-flex items-center gap-2 px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-lg border'
                                    style={{ 
                                        backgroundColor: `${getCategoryColor(formData.categoryId)}15`,
                                        borderColor: getCategoryColor(formData.categoryId),
                                        color: getCategoryColor(formData.categoryId)
                                    }}
                                >
                                    <span className='w-2 h-2 rounded-full' style={{ backgroundColor: getCategoryColor(formData.categoryId) }}></span>
                                    {categories.find(c => c.id === Number(formData.categoryId))?.name}
                                </span>
                            </div>
                        )}
                    </div>

                    <div className='space-y-2'>
                        <label className='text-base font-semibold text-homefix-text flex items-center gap-1'>
                            Status <span className='text-red-500'>*</span>
                        </label>
                        <select
                            className="w-full bg-white px-6 py-3.5 outline-none rounded-lg border border-gray-300 focus:border-homefix-primary transition-all text-gray-600 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%236B7280%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_1.5rem_center] bg-no-repeat text-left cursor-default"
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value === 'true' })}
                            dir="ltr"
                        >
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                        </select>
                    </div>

                    <div className='space-y-2'>
                        <label className='text-base font-semibold text-homefix-text flex items-center gap-1'>
                            Description <span className='text-red-500'>*</span>
                        </label>
                        <textarea
                            rows="4"
                            placeholder="Description"
                            className={`w-full bg-white px-6 py-3.5 outline-none rounded-lg border ${errors.description ? 'border-red-500' : 'border-gray-300'} focus:border-homefix-primary transition-all text-gray-600 resize-none text-left cursor-text`}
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
                            className="bg-homefix-primary text-white px-12 py-3 rounded-xl font-bold hover:bg-homefix-accent transition-colors uppercase tracking-wider shadow-md active:scale-95"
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
