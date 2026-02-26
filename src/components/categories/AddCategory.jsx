import React, { useState } from 'react';
import { ChevronLeft, Upload, X } from 'lucide-react';

const PRESET_COLORS = [
    '#1E3A8A', '#3B82F6', '#10B981', '#F59E0B', '#EF4444',
    '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16', '#6366F1'
];

const AddCategory = ({ onAddCategory, initialData, setCurrentView, setEditingCategory }) => {
    const isEdit = !!initialData;

    const [form, setForm] = useState({
        name: initialData?.name || '',
        description: initialData?.description || '',
        color: initialData?.color || '#1E3A8A',
        status: initialData?.status ?? 'in_active',
        image: initialData?.image || null,
        imagePreview: initialData?.image || null,
    });

    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = 'Category name is required';
        if (!form.description.trim()) newErrors.description = 'Description is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            onAddCategory({
                ...form,
                id: initialData?.id,
                status: form.status
            });
        }
    };

    const handleCancel = () => {
        if (setEditingCategory) {
            setEditingCategory(null);
        }
        setCurrentView('categories');
    };

    const inputClass = (fieldName) => `w-full bg-white px-6 py-3.5 outline-none rounded-lg border ${errors[fieldName] ? 'border-red-500' : 'border-gray-300'} focus:border-homefix-primary transition-all text-gray-600 text-left cursor-text`;

    return (
        <div className='space-y-6' dir="ltr">
            <div className='flex items-center justify-between'>
                <div className='bg-white border border-homefix-border rounded-xl px-8 py-4 shadow-sm'>
                    <h2 className='text-lg font-bold text-homefix-primary tracking-tight'>{isEdit ? 'Update Category' : 'Add New Category'}</h2>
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
                            Category Name <span className='text-red-500'>*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="category name"
                            className={inputClass('name')}
                            value={form.name}
                            onChange={(e) => {
                                setForm({ ...form, name: e.target.value });
                                if (errors.name) setErrors({ ...errors, name: '' });
                            }}
                            dir="ltr"
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div className='space-y-2'>
                        <label className='text-base font-semibold text-homefix-text flex items-center gap-1'>
                            Category Color <span className='text-red-500'>*</span>
                        </label>
                        <div className='flex flex-col gap-4'>
                            <div className='flex items-center gap-3'>
                                <input
                                    type="color"
                                    value={form.color}
                                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                                    className='w-14 h-14 rounded-lg border-2 border-homefix-border cursor-pointer p-1'
                                />
                                <input
                                    type="text"
                                    value={form.color}
                                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                                    className={inputClass('color')}
                                    placeholder="#1E3A8A"
                                />
                            </div>
                            <div className='flex flex-wrap gap-2'>
                                {PRESET_COLORS.map((color) => (
                                    <button
                                        key={color}
                                        type="button"
                                        onClick={() => setForm({ ...form, color })}
                                        className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${form.color === color ? 'border-homefix-text scale-110' : 'border-transparent'}`}
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className='space-y-2'>
                        <label className='text-base font-semibold text-homefix-text flex items-center gap-1'>
                            Category Image
                        </label>
                        <div className='flex flex-col gap-4'>
                            <label className="w-full bg-white px-6 py-3.5 rounded-lg border border-gray-300 flex items-center justify-between cursor-pointer hover:border-homefix-primary transition-all group">
                                <span className='text-gray-400 text-sm'>
                                    {form.image ? (typeof form.image === 'string' ? 'Current Image' : form.image.name) : 'Click to upload category image'}
                                </span>
                                <Upload className='w-5 h-5 text-gray-400 group-hover:text-homefix-primary transition-colors' />
                                <input
                                    type='file'
                                    className='hidden'
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];
                                        if (file) {
                                            const reader = new FileReader();
                                            reader.onloadend = () => {
                                                setForm({ ...form, image: file, imagePreview: reader.result });
                                            };
                                            reader.readAsDataURL(file);
                                        }
                                    }}
                                />
                            </label>

                            {form.imagePreview && (
                                <div className='relative w-32 h-32 rounded-lg overflow-hidden border border-homefix-border group'>
                                    <img
                                        src={form.imagePreview}
                                        alt="Preview"
                                        className='w-full h-full object-cover'
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setForm({ ...form, image: '', imagePreview: null })}
                                        className='absolute top-2 right-2 p-1.5 bg-homefix-alert text-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity'
                                    >
                                        <X className='w-4 h-4' />
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className='space-y-2'>
                        <label className='text-base font-semibold text-homefix-text flex items-center gap-1'>
                            Status <span className='text-red-500'>*</span>
                        </label>
                        <select
                            className="w-full bg-white px-6 py-3.5 outline-none rounded-lg border border-gray-300 focus:border-homefix-primary transition-all text-gray-600 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%236B7280%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_1.5rem_center] bg-no-repeat text-left cursor-default"
                            value={form.status}
                            onChange={(e) => setForm({ ...form, status: e.target.value })}
                            dir="ltr"
                        >
                            <option value="active">Active</option>
                            <option value="in_active">Inactive</option>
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
                            value={form.description}
                            onChange={(e) => {
                                setForm({ ...form, description: e.target.value });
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
                            {isEdit ? 'Update' : 'Save'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCategory;
