import React, { useState } from 'react';
import {
    ChevronLeft, User, Briefcase, Calendar, Star,
    MapPin, Phone, Mail, CheckCircle, XCircle,
    Image as ImageIcon, Filter, MoreHorizontal,
    ChevronDown, ChevronRight, AlertTriangle
} from 'lucide-react';

const ProviderDetails = ({ provider, setCurrentView, onApproveProvider, onRejectProvider, onApproveService, onRejectService }) => {
    const [showImage, setShowImage] = useState(false);
    const [showGallery, setShowGallery] = useState(false);
    const [showActionMenu, setShowActionMenu] = useState(false);

    // Modal states
    const [modalConfig, setModalConfig] = useState({
        isOpen: false,
        title: '',
        message: '',
        confirmText: '',
        onConfirm: () => { },
        type: 'primary'
    });

    if (!provider) return null;

    const openModal = (config) => {
        setModalConfig({ ...config, isOpen: true });
    };

    const closeModal = () => {
        setModalConfig({ ...modalConfig, isOpen: false });
    };

    const handleActionAll = (action) => {
        setShowActionMenu(false);
        const title = action === 'approve' ? 'Approve All Services' : 'Reject All Services';
        const message = action === 'approve'
            ? 'Are you sure you want to approve all requested services for this provider?'
            : 'Are you sure you want to reject all requested services for this provider? This will hide them from the platform.';

        openModal({
            title,
            message,
            confirmText: action === 'approve' ? 'Approve All' : 'Reject All',
            onConfirm: () => {
                (provider.services || []).forEach((service, idx) => {
                    if (action === 'approve') onApproveService(provider.id, service.id || idx);
                    else onRejectService(provider.id, service.id || idx);
                });
                closeModal();
            },
            type: action === 'approve' ? 'primary' : 'danger'
        });
    };

    const handleProviderAccept = () => {
        openModal({
            title: 'Confirm Provider Approval',
            message: 'By Approving this provider account, Services submitted by this provider will remain pending until individually reviewed.',
            confirmText: 'Accept',
            onConfirm: () => {
                onApproveProvider(provider.id);
                closeModal();
            },
            type: 'primary'
        });
    };

    const handleProviderReject = () => {
        openModal({
            title: 'Rejecting Provider',
            message: 'Rejecting this provider will automatically reject all associated services. This action cannot be undone.',
            confirmText: 'Reject',
            onConfirm: () => {
                onRejectProvider(provider.id);
                closeModal();
            },
            type: 'danger'
        });
    };

    const handleServiceAccept = (serviceId) => {
        openModal({
            title: 'Approve Service',
            message: 'Are you sure you want to approve this specific service? It will become visible once the provider is active.',
            confirmText: 'Approve',
            onConfirm: () => {
                onApproveService(provider.id, serviceId);
                closeModal();
            },
            type: 'primary'
        });
    };

    const handleServiceReject = (serviceId) => {
        openModal({
            title: 'Reject Service',
            message: 'This service will not be visible or bookable by customers in the platform.',
            confirmText: 'Reject',
            onConfirm: () => {
                onRejectService(provider.id, serviceId);
                closeModal();
            },
            type: 'danger'
        });
    };

    const renderRequestedServices = () => (
        <div className='animate-in fade-in slide-in-from-bottom-4 duration-500 mt-12'>
            <div className='flex items-center justify-between mb-8'>
                <div className='flex items-center gap-4'>
                    <h3 className="text-2xl font-black text-homefix-primary italic tracking-tight">Requested Services</h3>
                    <div className='p-2.5 bg-white border border-homefix-border rounded-xl shadow-sm cursor-pointer hover:bg-gray-50 group transition-all'>
                        <Filter className='w-5 h-5 text-homefix-primary group-hover:scale-110 transition-transform' />
                    </div>
                </div>

                {/* Action Button for Services Section */}
                <div className="relative">
                    <button
                        onClick={() => setShowActionMenu(!showActionMenu)}
                        className='bg-homefix-primary text-white pl-8 pr-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-6 shadow-xl hover:bg-homefix-primary-dark transition-all transform hover:scale-105 active:scale-95'
                    >
                        Action <div className='w-px h-5 bg-white/20'></div> <MoreHorizontal className='w-5 h-5' />
                    </button>

                    {showActionMenu && (
                        <>
                            <div className="fixed inset-0 z-[60]" onClick={() => setShowActionMenu(false)}></div>
                            <div className="absolute right-0 mt-4 w-56 bg-white border border-homefix-border rounded-2xl shadow-premium z-[70] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                                <div className="p-2 space-y-1">
                                    <button
                                        onClick={() => handleActionAll('approve')}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-homefix-primary hover:bg-blue-50 transition-colors text-left rounded-xl"
                                    >
                                        <CheckCircle className="w-4 h-4 text-green-500" />
                                        Accept All
                                    </button>
                                    <button
                                        onClick={() => handleActionAll('reject')}
                                        className="w-full flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-homefix-alert hover:bg-red-50 transition-colors text-left rounded-xl"
                                    >
                                        <XCircle className="w-4 h-4 text-red-500" />
                                        Reject All
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="space-y-10">
                {(provider.services || []).map((service, idx) => (
                    <div key={idx} className="bg-white border border-homefix-border rounded-[2.5rem] p-12 shadow-premium space-y-12 group transition-all duration-500 hover:border-homefix-primary/10">
                        {/* Grid structure: 2 Columns, 3 Rows for key details + Description full width */}
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6'>
                            <TableCol label="Category" value={service.category} />
                            <TableCol label="Sub category" value={service.subcategory} />

                            <TableCol label="Services" value={service.name} />
                            <TableCol label="Commission" value={`${service.commission || 10}%`} />

                            <TableCol label="Price Type" value={service.priceType} />
                            <TableCol label="Price" value={`$${service.price}`} />

                            {/* Description Full Width below or as part of flow */}
                            <div className="md:col-span-2 pt-4">
                                <TableCol label="Description" value={service.description} />
                            </div>
                        </div>

                        {/* Collapsible Visuals */}
                        <div className='space-y-5 pt-4 bg-gray-50/30 rounded-3xl p-6 border border-gray-50'>
                            {/* Service Image Toggle */}
                            <div>
                                <button
                                    onClick={() => setShowImage(!showImage)}
                                    className='flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.2em] text-homefix-primary hover:text-homefix-accent transition-colors py-2'
                                >
                                    {showImage ? <ChevronDown className='w-4 h-4' /> : <ChevronRight className='w-4 h-4' />}
                                    Service Image
                                </button>
                                {showImage && (
                                    <div className='mt-6 animate-in slide-in-from-top-4 duration-500'>
                                        <div className='w-40 h-40 rounded-[2rem] bg-white border-2 border-dashed border-gray-200 flex items-center justify-center shadow-inner'>
                                            <ImageIcon className='w-10 h-10 text-gray-200' />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Service Gallery Toggle */}
                            <div>
                                <button
                                    onClick={() => setShowGallery(!showGallery)}
                                    className='flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.2em] text-homefix-primary hover:text-homefix-accent transition-colors py-2'
                                >
                                    {showGallery ? <ChevronDown className='w-4 h-4' /> : <ChevronRight className='w-4 h-4' />}
                                    Service Gallery
                                </button>
                                {showGallery && (
                                    <div className='mt-6 flex flex-wrap gap-4 animate-in slide-in-from-top-4 duration-500'>
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className='w-20 h-20 rounded-2xl bg-white border-2 border-dashed border-gray-200 flex items-center justify-center hover:border-homefix-primary hover:shadow-lg transition-all cursor-pointer group/img'>
                                                <ImageIcon className='w-6 h-6 text-gray-300 group-hover/img:text-homefix-primary transition-colors' />
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Actions with Vivid Colors */}
                        <div className='flex justify-end gap-4 pt-6'>
                            <button
                                onClick={() => handleServiceAccept(service.id || idx)}
                                disabled={service.status === 'Approved'}
                                className='bg-homefix-primary text-white px-12 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-homefix-primary/30 hover:bg-homefix-primary-dark transition-all disabled:opacity-50 active:scale-95 transform hover:-translate-y-1'
                            >
                                Accept
                            </button>
                            <button
                                onClick={() => handleServiceReject(service.id || idx)}
                                className='bg-white text-homefix-alert border-2 border-homefix-alert px-12 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-homefix-alert/10 hover:bg-homefix-alert hover:text-white transition-all active:scale-95 transform hover:-translate-y-1'
                            >
                                Reject
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className='space-y-10 max-w-[1400px] mx-auto pb-20 relative'>
            {/* Modal Overlay */}
            {modalConfig.isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-0">
                    <div className="absolute inset-0 bg-homefix-primary-dark/80 backdrop-blur-md animate-in fade-in duration-300" onClick={closeModal}></div>
                    <div className="relative bg-white w-full max-w-[480px] rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
                        <div className="p-10 sm:p-12 space-y-10">
                            <div className="text-center space-y-6">
                                <div className={`w-20 h-20 mx-auto rounded-[2rem] flex items-center justify-center shadow-lg ${modalConfig.type === 'danger' ? 'bg-red-50 text-red-500 shadow-red-100' : 'bg-blue-50 text-homefix-primary shadow-blue-100'}`}>
                                    <AlertTriangle className="w-10 h-10" />
                                </div>
                                <h3 className="text-3xl font-black text-homefix-primary italic tracking-tight capitalize">{modalConfig.title}</h3>
                                <p className="text-sm text-gray-500 leading-relaxed font-bold px-4">
                                    {modalConfig.message}
                                </p>
                            </div>

                            <div className="flex gap-4">
                                <button
                                    onClick={modalConfig.onConfirm}
                                    className={`flex-1 py-4.5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl transition-all active:scale-95 transform hover:-translate-y-1 ${modalConfig.type === 'danger'
                                        ? 'bg-red-500 text-white hover:bg-red-600 shadow-red-200'
                                        : 'bg-homefix-primary text-white hover:bg-homefix-primary-dark shadow-homefix-primary/30'
                                        }`}
                                >
                                    {modalConfig.confirmText}
                                </button>
                                <button
                                    onClick={closeModal}
                                    className="flex-1 py-4.5 bg-white text-gray-400 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] border-2 border-gray-100 hover:bg-gray-50 transition-all active:scale-95"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Main UI Header */}
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-6'>
                    <button
                        onClick={() => setCurrentView(provider.status === 'Pending' ? 'pending-providers' : 'providers')}
                        className='p-3 bg-white border border-homefix-border rounded-2xl text-homefix-primary hover:bg-homefix-primary hover:text-white transition-all shadow-md group'
                    >
                        <ChevronLeft className='w-7 h-7 group-hover:-translate-x-1 transition-transform' />
                    </button>
                    <div className='bg-white border border-homefix-border rounded-[1.5rem] px-10 py-3.5 shadow-sm'>
                        <h1 className='text-sm font-black text-homefix-primary tracking-[0.3em] capitalize'>Provider Details</h1>
                    </div>
                </div>
            </div>

            {/* Provider Profile Actions Local - Above Info Boxes with Vivid Styling */}
            {provider.status === 'Pending' && (
                <div className='flex items-center justify-end border-b-2 border-gray-100 pb-8 mt-4 mb-4 animate-in slide-in-from-top-4 duration-700'>
                    <div className='flex gap-4'>
                        <button
                            onClick={handleProviderAccept}
                            className='bg-homefix-primary text-white px-14 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-homefix-primary/40 hover:bg-homefix-primary-dark hover:scale-105 active:scale-95 transition-all transform'
                        >
                            Accept Profile
                        </button>
                        <button
                            onClick={handleProviderReject}
                            className='bg-white text-homefix-alert border-2 border-homefix-alert px-14 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-homefix-alert/10 hover:bg-homefix-alert hover:text-white hover:scale-105 active:scale-95 transition-all transform'
                        >
                            Reject Profile
                        </button>
                    </div>
                </div>
            )}


            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-6">
                <div className="bg-white border border-homefix-border rounded-[3rem] p-12 shadow-premium group hover:border-homefix-primary/20 transition-all">
                    <h3 className="text-2xl font-black text-homefix-primary italic tracking-tight border-b-2 border-gray-50 pb-6 mb-10 flex items-center gap-4">
                        <div className='w-3 h-3 bg-homefix-primary rounded-full shadow-lg shadow-homefix-primary/40 animate-pulse'></div>
                        Provider Registration Info
                    </h3>
                    <div className="space-y-8">
                        <FigmaInfoSide label="Name" value={provider.name} />
                        <FigmaInfoSide label="Contact Number" value={provider.contactNumber} />
                        <FigmaInfoSide label="Email Address" value={provider.email} />
                        <FigmaInfoSide label="Physical Address" value={provider.address} />
                    </div>
                </div>

                <div className="bg-white border border-homefix-border rounded-[3rem] p-12 shadow-premium group hover:border-homefix-primary/20 transition-all">
                    <h3 className="text-2xl font-black text-homefix-primary italic tracking-tight border-b-2 border-gray-50 pb-6 mb-10 flex items-center gap-4">
                        <div className='w-3 h-3 bg-homefix-accent rounded-full shadow-lg shadow-homefix-accent/40 animate-pulse'></div>
                        Account Profile Discovery
                    </h3>
                    <div className="space-y-8">
                        <FigmaInfoSide label="Profile Image" value={provider.profileImage ? "Available (Verified)" : "Standard User Icon"} />
                        <FigmaInfoSide label="Joining Date" value={provider.joiningDate} />
                        <FigmaInfoSide label="Service Area" value={provider.serviceAreas?.join(', ') || 'Metropolitan Cairo'} />
                        <FigmaInfoSide label="Current Status" value={
                            <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase shadow-sm border-2 ${provider.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' :
                                provider.status === 'Rejected' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-yellow-50 text-yellow-700 border-yellow-200'
                                }`}>
                                {provider.status}
                            </span>
                        } />
                    </div>
                </div>
            </div>

            {renderRequestedServices()}
        </div>
    );
};

const FigmaInfoSide = ({ label, value }) => (
    <div className="flex items-center justify-between gap-10 group/info border-b border-gray-50/50 pb-2">
        <span className="text-homefix-primary text-[11px] font-black capitalize tracking-[0.2em] whitespace-nowrap">{label}</span>
        <div className="text-gray-500 text-sm font-bold text-right transition-all truncate capitalize">{value || 'N/A'}</div>
    </div>
);

const TableCol = ({ label, value, className = "" }) => (
    <div className={`flex items-center justify-between gap-6 ${className} group/col border-b border-gray-50 pb-2`}>
        <p className='text-[10px] text-homefix-primary font-black capitalize tracking-widest block transition-colors'>{label}</p>
        <p className='text-[11px] font-bold text-gray-500 leading-tight text-right italic capitalize truncate max-w-[60%]'>
            {value || '-'}
        </p>
    </div>
);

export default ProviderDetails;
