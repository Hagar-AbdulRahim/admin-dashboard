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
    const [viewerImage, setViewerImage] = useState(null);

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
                    <h3 className="text-xl font-black text-homefix-primary italic tracking-tight">Requested Services</h3>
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
                                        <CheckCircle className="w-4 h-4 text-homefix-primary" />
                                        ACCEPT ALL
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
                    <div key={idx} className="bg-white border border-homefix-border rounded-[1.5rem] p-8 shadow-premium space-y-10 group transition-all duration-500 hover:border-homefix-primary/10">
                        {/* Grid structure: 2 Columns, 3 Rows for key details + Description full width */}
                        <div className='grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6'>
                            <TableCol label="Category" value={service.category} />
                            <TableCol label="Sub category" value={service.subcategory} />
                            <TableCol label="Services" value={service.name} />
                            <TableCol label="Commission" value={`${service.commission || 10}%`} />
                            <TableCol label="Price Type" value={service.priceType} />
                            <TableCol label="Price" value={`$${service.price}`} />
                            <TableCol label="Description" value={service.description} />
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
                                        <div
                                            onClick={() => setViewerImage(service.image || 'default')}
                                            className='w-44 h-44 rounded-[2.5rem] bg-white border border-gray-100 flex items-center justify-center shadow-premium cursor-pointer hover:border-homefix-primary hover:shadow-xl transition-all overflow-hidden relative group/simg'
                                        >
                                            {service.image ? (
                                                <>
                                                    <img src={service.image} alt="service" className="w-full h-full object-cover transition-transform duration-700 group-hover/simg:scale-110" />
                                                    <div className="absolute inset-0 bg-black/5 opacity-0 group-hover/simg:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                        <ImageIcon className="w-6 h-6 text-white" />
                                                    </div>
                                                </>
                                            ) : (
                                                <ImageIcon className='w-12 h-12 text-gray-200' />
                                            )}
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
                                        {(service.gallery || [1, 2, 3, 4]).map((img, i) => (
                                            <div
                                                key={i}
                                                onClick={() => setViewerImage(typeof img === 'string' ? img : 'default')}
                                                className='w-20 h-20 rounded-2xl bg-white border-2 border-dashed border-gray-200 flex items-center justify-center hover:border-homefix-primary hover:shadow-lg transition-all cursor-pointer group/img'
                                            >
                                                {typeof img === 'string' ? (
                                                    <img src={img} alt="gallery" className="w-full h-full object-cover rounded-2xl" />
                                                ) : (
                                                    <ImageIcon className='w-6 h-6 text-gray-300 group-hover/img:text-homefix-primary transition-colors' />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Actions with Vivid Colors */}
                        <div className='flex justify-end gap-4 pt-6'>
                            {service.status === 'Approved' ? (
                                <div className='flex items-center gap-2 bg-green-50 text-green-500 border border-green-100 px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-green-100/50'>
                                    <CheckCircle className='w-4 h-4' />
                                    APPROVED
                                </div>
                            ) : (
                                <>
                                    <button
                                        onClick={() => handleServiceAccept(service.id || idx)}
                                        className='bg-[#1E3A8A] text-white px-12 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-[#1E3A8A]/30 hover:bg-[#0B1E4A] transition-all active:scale-95 transform hover:-translate-y-1'
                                    >
                                        ACCEPT
                                    </button>
                                    <button
                                        onClick={() => handleServiceReject(service.id || idx)}
                                        className='bg-white text-homefix-alert border-2 border-homefix-alert px-12 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-homefix-alert/10 hover:bg-homefix-alert hover:text-white transition-all active:scale-95 transform hover:-translate-y-1'
                                    >
                                        REJECT
                                    </button>
                                </>
                            )}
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
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={closeModal}></div>
                    <div className="relative bg-white w-full max-w-[420px] rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20">
                        <div className="p-8 sm:p-10 space-y-8">
                            <div className="text-center space-y-5">
                                <div className={`w-16 h-16 mx-auto rounded-[1.5rem] flex items-center justify-center shadow-lg ${modalConfig.type === 'danger' ? 'bg-red-50 text-red-500 shadow-red-100' : 'bg-blue-50 text-homefix-primary shadow-blue-100'}`}>
                                    <AlertTriangle className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-black text-homefix-primary italic tracking-tight capitalize">{modalConfig.title}</h3>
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
                                    {modalConfig.confirmText.toUpperCase()}
                                </button>
                                <button
                                    onClick={closeModal}
                                    className="flex-1 py-4.5 bg-white text-gray-400 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] border-2 border-gray-100 hover:bg-gray-50 transition-all active:scale-95"
                                >
                                    CANCEL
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
                        <h1 className='text-xl font-black text-homefix-primary italic tracking-tight capitalize'>Provider Details</h1>
                    </div>
                </div>
            </div>

            {/* Provider Profile Actions Local - Above Info Boxes with Vivid Styling */}
            {provider.status === 'Pending' && (
                <div className='flex items-center justify-end border-b-2 border-gray-100 pb-8 mt-4 mb-4 animate-in slide-in-from-top-4 duration-700'>
                    <div className='flex gap-4'>
                        <button
                            onClick={handleProviderAccept}
                            className='bg-[#1E3A8A] text-white px-14 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-[#1E3A8A]/40 hover:bg-[#0B1E4A] hover:scale-105 active:scale-95 transition-all transform'
                        >
                            ACCEPT PROFILE
                        </button>
                        <button
                            onClick={handleProviderReject}
                            className='bg-white text-homefix-alert border-2 border-homefix-alert px-14 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl shadow-homefix-alert/10 hover:bg-homefix-alert hover:text-white hover:scale-105 active:scale-95 transition-all transform'
                        >
                            REJECT PROFILE
                        </button>
                    </div>
                </div>
            )}


            {/* Redesigned Provider Details Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                {/* Card 1: Provider Profile */}
                <div className="bg-white border border-homefix-border rounded-[2.5rem] p-6 shadow-premium flex flex-col items-center">
                    <div className="w-full flex items-center gap-3 mb-6">
                        <div className="p-2 bg-blue-50 rounded-lg">
                            <User className="w-4 h-4 text-homefix-primary" />
                        </div>
                        <h3 className="text-[14px] font-black text-homefix-primary tracking-wider uppercase">Provider Profile</h3>
                    </div>

                    <div
                        className="relative w-36 h-36 mb-4 cursor-pointer group"
                        onClick={() => setViewerImage(provider.profileImage || 'default')}
                    >
                        <div className="absolute inset-0 rounded-full border-8 border-blue-50/50 group-hover:border-blue-100/50 transition-all duration-500"></div>
                        <div className="w-full h-full rounded-full bg-white border border-blue-100 flex items-center justify-center overflow-hidden shadow-inner">
                            {provider.profileImage ? (
                                <img src={provider.profileImage} alt={provider.name} className="w-full h-full object-cover" />
                            ) : (
                                <User className="w-16 h-16 text-blue-100" />
                            )}
                        </div>
                        <div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/5 transition-all duration-500 flex items-center justify-center">
                            <ImageIcon className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-all duration-500" />
                        </div>
                    </div>

                    <h2 className="text-[24px] font-black text-homefix-primary mb-6 tracking-tight">{provider.name}</h2>

                    <div className="w-full space-y-3">
                        <div className="flex justify-between items-center border-b border-gray-50 pb-2">
                            <span className="text-[12px] font-black text-homefix-primary uppercase tracking-widest">Email Address</span>
                            <span className="text-[15px] font-bold text-gray-500 italic">{provider.email}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-50 pb-2">
                            <span className="text-[12px] font-black text-homefix-primary uppercase tracking-widest">Contact Number</span>
                            <span className="text-[15px] font-bold text-gray-500 italic">{provider.contactNumber}</span>
                        </div>
                    </div>
                </div>

                {/* Card 2: Additional Info */}
                <div className="bg-white border border-homefix-border rounded-[2.5rem] p-6 shadow-premium">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-blue-50 rounded-lg">
                            <Phone className="w-4 h-4 text-homefix-primary" />
                        </div>
                        <h3 className="text-[14px] font-black text-homefix-primary tracking-wider uppercase">Additional Info</h3>
                    </div>

                    <div className="space-y-6">
                        <div className="flex justify-between items-center border-b border-gray-50 pb-2">
                            <span className="text-[12px] font-black text-homefix-primary uppercase tracking-widest">Registered On</span>
                            <span className="text-[15px] font-bold text-gray-400 italic">{provider.joiningDate}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-50 pb-2">
                            <span className="text-[12px] font-black text-homefix-primary uppercase tracking-widest">City</span>
                            <span className="text-[15px] font-bold text-gray-400 italic">{provider.serviceAreas?.[0] || 'Cairo'}</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-gray-50 pb-2">
                            <span className="text-[12px] font-black text-homefix-primary uppercase tracking-widest">Address</span>
                            <span className="text-[15px] font-bold text-gray-400 italic">{provider.address}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-[12px] font-black text-homefix-primary uppercase tracking-widest">Account Status</span>
                            <div className={`px-4 py-1.5 rounded-xl text-[11px] font-extrabold uppercase flex items-center gap-2 ${provider.status === 'Pending' ? 'bg-orange-50 text-orange-400 border border-orange-100' :
                                provider.status === 'Approved' ? 'bg-green-50 text-green-500 border border-green-100' :
                                    'bg-red-50 text-red-500 border border-red-100'
                                }`}>
                                <div className={`w-1.5 h-1.5 rounded-full ${provider.status === 'Pending' ? 'bg-orange-400' :
                                    provider.status === 'Approved' ? 'bg-green-500' :
                                        'bg-red-500'
                                    }`}></div>
                                {provider.status}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Photo Viewer Modal */}
            {viewerImage && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/90 backdrop-blur-md animate-in fade-in duration-500" onClick={() => setViewerImage(null)}></div>
                    <button
                        onClick={() => setViewerImage(null)}
                        className="absolute top-6 right-6 p-4 text-white/60 hover:text-white transition-colors z-[120]"
                    >
                        <XCircle className="w-10 h-10" />
                    </button>
                    <div className="relative max-w-5xl max-h-[95vh] w-full h-full flex items-center justify-center animate-in zoom-in-95 duration-500 z-[120]">
                        {(viewerImage && viewerImage !== 'default') ? (
                            <img
                                src={viewerImage}
                                alt="viewer"
                                className="max-w-full max-h-full rounded-3xl object-contain shadow-2xl"
                            />
                        ) : (
                            <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center">
                                <User className="w-32 h-32 text-white/20" />
                            </div>
                        )}
                    </div>
                </div>
            )}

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

const TableCol = ({ label, value, className = "" }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const isDescription = label.toLowerCase() === 'description';
    const maxLength = 60;
    const shouldTruncate = isDescription && value && value.length > maxLength;

    return (
        <div className={`flex flex-col gap-1.5 ${className} group/col border-b border-gray-50 pb-1.5`}>
            <div className="flex items-center gap-2">
                <p className='text-[12px] text-homefix-primary font-black capitalize tracking-widest block transition-colors'>{label}:</p>
                {!isDescription && (
                    <p className='text-[13px] font-bold text-gray-500 leading-tight italic capitalize truncate'>
                        {value || '-'}
                    </p>
                )}
            </div>
            {isDescription && (
                <div className="w-full">
                    <p className={`text-[13px] font-bold text-gray-500 leading-relaxed italic capitalize transition-all duration-300 ${isExpanded ? 'whitespace-normal' : 'truncate max-w-full'}`}>
                        {shouldTruncate && !isExpanded ? `${value.substring(0, maxLength)}...` : value || '-'}
                    </p>
                    {shouldTruncate && (
                        <div className="flex justify-end mt-1">
                            <button
                                onClick={() => setIsExpanded(!isExpanded)}
                                className="text-[10px] font-black text-homefix-primary hover:text-homefix-primary-dark uppercase tracking-widest underline transition-colors"
                            >
                                {isExpanded ? 'Show Less' : 'Read More'}
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ProviderDetails;
