import React, { useState, useEffect } from 'react';
import { ChevronLeft, Upload, X } from 'lucide-react';

const AddService = ({ onAddService, categories, subcategories, initialData, setCurrentView }) => {
    const isEdit = !!initialData;
    const [form, setForm] = useState({
        name: initialData?.name || '',
        categoryId: initialData?.categoryId || '',
        subcategoryId: initialData?.subcategoryId || '',
        pricingType: initialData?.pricingType || 'Fixed',
        price: initialData?.price || '',
        commissionType: initialData?.commissionType || 'Percentage',
        commissionValue: initialData?.commissionValue || '',
        discount: initialData?.discount || '0',
        status: initialData?.status ?? true,
        description: initialData?.description || '',
    });

    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = 'Service name is required';
        if (!form.categoryId) newErrors.categoryId = 'Category is required';
        if (!form.subcategoryId) newErrors.subcategoryId = 'Sub-category is required';
        if (!form.price) newErrors.price = 'Price is required';
        if (!form.description.trim()) newErrors.description = 'Description is required';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            onAddService(form);
        }
    };

    const inputClass = (fieldName) => `w-full bg-white px-6 py-3.5 rounded-lg border-2 ${errors[fieldName] ? 'border-red-500' : 'border-gray-200'} focus:border-gray-400 transition-all text-homefix-text outline-none cursor-text focus:ring-4 focus:ring-gray-100 shadow-sm`;
    const labelClass = "text-[10px] font-black text-homefix-primary uppercase tracking-widest block mb-2 px-1";

    // Filter subcategories based on selected category
    const filteredSubcategories = subcategories.filter(sub => sub.categoryId === Number(form.categoryId));

    return (
        <div className='space-y-6' dir="ltr">
            {/* Top Header */}
            <div className='flex items-center justify-between'>
                <div className='bg-white border border-homefix-border rounded-xl px-8 py-3 shadow-sm'>
                    <h2 className='text-lg font-bold text-homefix-primary tracking-tight'>{isEdit ? 'Update Service' : 'Add New Service'}</h2>
                </div>
                <button
                    onClick={() => setCurrentView('services')}
                    className='flex items-center gap-2 bg-homefix-primary text-white px-6 py-3 rounded-xl text-xs font-black hover:bg-homefix-primary/90 transition-all uppercase tracking-widest shadow-md active:scale-95'
                >
                    <ChevronLeft className='w-4 h-4' />
                    BACK
                </button>
            </div>

            {/* Form Card */}
            <div className='bg-white border border-homefix-border rounded-2xl p-10 shadow-premium'>
                <form onSubmit={handleSubmit} className='space-y-8 text-left'>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                        <div className='space-y-1'>
                            <label className={labelClass}>Service Name <span className='text-homefix-alert'>*</span></label>
                            <input
                                type="text"
                                placeholder="Service Name"
                                className={inputClass('name')}
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                            {errors.name && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.name}</p>}
                        </div>

                        <div className='space-y-1'>
                            <label className={labelClass}>Select Category <span className='text-homefix-alert'>*</span></label>
                            <select
                                className={`${inputClass('categoryId')} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%22%20fill%3D%22none%22%20stroke%3D%22%231E3A8A%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_1.5rem_center] bg-no-repeat cursor-pointer text-xs font-bold uppercase`}
                                value={form.categoryId}
                                onChange={(e) => setForm({ ...form, categoryId: e.target.value, subcategoryId: '' })}
                            >
                                <option value="">Select Category</option>
                                {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                            </select>
                            {errors.categoryId && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.categoryId}</p>}
                        </div>

                        <div className='space-y-1'>
                            <label className={labelClass}>Select Sub-Category <span className='text-homefix-alert'>*</span></label>
                            <select
                                className={`${inputClass('subcategoryId')} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%22%20fill%3D%22none%22%20stroke%3D%22%231E3A8A%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_1.5rem_center] bg-no-repeat cursor-pointer text-xs font-bold uppercase`}
                                value={form.subcategoryId}
                                onChange={(e) => setForm({ ...form, subcategoryId: e.target.value })}
                                disabled={!form.categoryId}
                            >
                                <option value="">Select Sub-Category</option>
                                {filteredSubcategories.map(sub => <option key={sub.id} value={sub.id}>{sub.name}</option>)}
                            </select>
                            {errors.subcategoryId && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.subcategoryId}</p>}
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                        <div className='space-y-1'>
                            <label className={labelClass}>Pricing Type</label>
                            <select
                                className={`${inputClass('pricingType')} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%22%20fill%3D%22none%22%20stroke%3D%22%231E3A8A%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_1.5rem_center] bg-no-repeat cursor-pointer text-xs font-bold uppercase`}
                                value={form.pricingType}
                                onChange={(e) => setForm({ ...form, pricingType: e.target.value })}
                            >
                                <option value="Fixed">Fixed</option>
                                <option value="Hourly">Hourly</option>
                            </select>
                        </div>

                        <div className='space-y-1'>
                            <label className={labelClass}>Price <span className='text-homefix-alert'>*</span></label>
                            <input
                                type="number"
                                placeholder="Price"
                                className={inputClass('price')}
                                value={form.price}
                                onChange={(e) => setForm({ ...form, price: e.target.value })}
                            />
                            {errors.price && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.price}</p>}
                        </div>

                        <div className='space-y-1'>
                            <label className={labelClass}>Commission type</label>
                            <select
                                className={`${inputClass('commissionType')} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%22%20fill%3D%22none%22%20stroke%3D%22%231E3A8A%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_1.5rem_center] bg-no-repeat cursor-pointer text-xs font-bold uppercase`}
                                value={form.commissionType}
                                onChange={(e) => setForm({ ...form, commissionType: e.target.value })}
                            >
                                <option value="Percentage">Percentage</option>
                                <option value="Fixed Amount">Fixed Amount</option>
                            </select>
                        </div>
                    </div>

                    <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                        <div className='space-y-1'>
                            <label className={labelClass}>Commission value</label>
                            <input
                                type="number"
                                placeholder="Commission Value"
                                className={inputClass('commissionValue')}
                                value={form.commissionValue}
                                onChange={(e) => setForm({ ...form, commissionValue: e.target.value })}
                            />
                        </div>

                        <div className='space-y-1'>
                            <label className={labelClass}>Discount (%)</label>
                            <input
                                type="number"
                                placeholder="0"
                                className={inputClass('discount')}
                                value={form.discount}
                                onChange={(e) => setForm({ ...form, discount: e.target.value })}
                            />
                        </div>

                        <div className='space-y-1'>
                            <label className={labelClass}>Status <span className='text-homefix-alert'>*</span></label>
                            <select
                                className={`${inputClass('status')} appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%22%20fill%3D%22none%22%20stroke%3D%22%231E3A8A%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:18px] bg-[right_1.5rem_center] bg-no-repeat cursor-pointer text-xs font-bold uppercase`}
                                value={form.status}
                                onChange={(e) => setForm({ ...form, status: e.target.value === 'true' })}
                            >
                                <option value="true">Active</option>
                                <option value="false">Inactive</option>
                            </select>
                        </div>
                    </div>

                    <div className='space-y-1'>
                        <label className={labelClass}>Description <span className='text-homefix-alert'>*</span></label>
                        <textarea
                            rows="4"
                            placeholder="Detailed description..."
                            className={`${inputClass('description')} resize-none`}
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                        ></textarea>
                        {errors.description && <p className="text-homefix-alert text-[10px] font-bold mt-1 uppercase">{errors.description}</p>}
                    </div>

                    <div className='flex justify-end pt-4'>
                        <button
                            type="submit"
                            className="bg-homefix-primary text-white px-12 py-3.5 rounded-xl font-black text-xs uppercase tracking-[0.2em] hover:bg-homefix-primary/90 transition-all shadow-xl active:scale-95"
                        >
                            {isEdit ? 'Update' : 'Save'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddService;
