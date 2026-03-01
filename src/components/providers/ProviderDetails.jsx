import React, { useState } from 'react';
import {
    ChevronLeft, User, Briefcase, Calendar, Settings, Star,
    MapPin, Phone, Mail, CheckCircle, XCircle, Clock
} from 'lucide-react';

const ProviderDetails = ({ provider, setCurrentView, onApprove, onReject }) => {
    const [activeTab, setActiveTab] = useState('overview');

    if (!provider) return null;

    const tabs = [
        { id: 'overview', label: 'Overview', icon: User },
        { id: 'services', label: 'Services', icon: Briefcase },
        { id: 'bookings', label: 'Bookings', icon: Calendar },
        { id: 'reviews', label: 'Reviews', icon: Star },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    const renderOverview = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white border border-homefix-border rounded-2xl p-6 space-y-6">
                <h3 className="text-sm font-black text-homefix-primary uppercase tracking-widest border-b border-gray-100 pb-4">Personal Information</h3>
                <div className="space-y-4">
                    <InfoItem icon={User} label="Full Name" value={provider.name} />
                    <InfoItem icon={Mail} label="Email Address" value={provider.email || 'n/a'} />
                    <InfoItem icon={Phone} label="Contact Number" value={provider.contactNumber} />
                    <InfoItem icon={MapPin} label="Location" value={provider.location || 'Cairo, Egypt'} />
                </div>
            </div>

            <div className="bg-white border border-homefix-border rounded-2xl p-6 space-y-6">
                <h3 className="text-sm font-black text-homefix-primary uppercase tracking-widest border-b border-gray-100 pb-4">Business Details</h3>
                <div className="space-y-4">
                    <InfoItem icon={Briefcase} label="Provider Type" value={provider.providerType} />
                    <InfoItem icon={Clock} label="Joining Date" value={provider.joiningDate} />
                    <InfoItem icon={CheckCircle} label="Total Services" value={provider.services?.length || 0} />
                    <div className="flex items-center gap-4 py-2">
                        <div className="w-10 h-10 rounded-xl bg-yellow-50 flex items-center justify-center">
                            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                        </div>
                        <div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Average Rating</p>
                            <p className="text-sm font-black text-homefix-primary">{provider.rating?.toFixed(1) || '0.0'} / 5.0</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="md:col-span-2 bg-white border border-homefix-border rounded-2xl p-6">
                <h3 className="text-sm font-black text-homefix-primary uppercase tracking-widest border-b border-gray-100 pb-4">Bio / Description</h3>
                <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                    {provider.description || "No description provided by the provider. This professional is registered as a " + provider.providerType + " and joined on " + provider.joiningDate + "."}
                </p>
            </div>
        </div>
    );

    const renderServices = () => (
        <div className="bg-white border border-homefix-border rounded-2xl overflow-hidden animate-in fade-in duration-500">
            <table className="w-full text-left border-collapse">
                <thead className="bg-homefix-primary text-white">
                    <tr>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Service Name</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Category</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Price</th>
                        <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {(provider.services || []).map((service, idx) => (
                        <tr key={idx} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 text-sm font-bold text-homefix-primary">{service.name}</td>
                            <td className="px-6 py-4 text-xs text-gray-500 font-bold uppercase tracking-widest">{service.category || 'Maintenance'}</td>
                            <td className="px-6 py-4 text-sm font-black text-homefix-primary">${service.price || '0.00'}</td>
                            <td className="px-6 py-4">
                                <span className="px-3 py-1 bg-green-50 text-green-700 text-[9px] font-black uppercase tracking-widest rounded-lg border border-green-100">
                                    Approved
                                </span>
                            </td>
                        </tr>
                    ))}
                    {(!provider.services || provider.services.length === 0) && (
                        <tr>
                            <td colSpan="4" className="px-6 py-12 text-center text-gray-400 font-bold uppercase tracking-widest text-xs">No services listed</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );

    const renderBookings = () => (
        <div className="bg-white border border-homefix-border rounded-2xl p-12 text-center animate-in fade-in duration-500">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-gray-400 font-black text-xs uppercase tracking-widest">No bookings found for this provider</h3>
        </div>
    );

    const renderReviews = () => (
        <div className="space-y-4 animate-in fade-in duration-500">
            {(provider.reviews || []).map((review, idx) => (
                <div key={idx} className="bg-white border border-homefix-border rounded-2xl p-6 shadow-sm">
                    <div className="flex justify-between items-start">
                        <div className="flex gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 font-black text-xs uppercase">
                                {review.userName?.charAt(0) || 'U'}
                            </div>
                            <div>
                                <p className="text-sm font-black text-homefix-primary">{review.userName || 'Customer'}</p>
                                <p className="text-[10px] text-gray-400 font-bold">{review.date || 'Jan 20, 2024'}</p>
                            </div>
                        </div>
                        <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-3.5 h-3.5 ${i < (review.rating || 5) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'}`} />
                            ))}
                        </div>
                    </div>
                    <p className="mt-4 text-sm text-gray-600 leading-relaxed italic border-l-4 border-homefix-primary/20 pl-4">
                        "{review.comment || 'Excellent service, highly recommended!'}"
                    </p>
                </div>
            ))}
            {(!provider.reviews || provider.reviews.length === 0) && (
                <div className="bg-white border border-homefix-border rounded-2xl p-12 text-center">
                    <p className="text-gray-400 font-black text-xs uppercase tracking-widest">No reviews yet</p>
                </div>
            )}
        </div>
    );

    const renderSettings = () => (
        <div className="bg-white border border-homefix-border rounded-2xl p-8 space-y-8 animate-in fade-in duration-500">
            <div className="border-b border-gray-100 pb-6">
                <h3 className="text-sm font-black text-homefix-primary uppercase tracking-widest mb-1">Account Eligibility</h3>
                <p className="text-xs text-gray-400 font-bold mb-4">Manage provider's account status and permissions</p>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <div>
                        <p className="text-sm font-bold text-homefix-primary">Instant Booking</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tight">Allow bookings without manual confirmation</p>
                    </div>
                    <div className="w-12 h-6 bg-homefix-primary/20 rounded-full relative cursor-not-allowed">
                        <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1"></div>
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-sm font-black text-red-500 uppercase tracking-widest mb-1">Critical Actions</h3>
                <p className="text-xs text-gray-400 font-bold mb-4">Careful - these actions cannot be undone</p>
                <button className="px-6 py-2 bg-red-50 text-red-600 rounded-xl text-[10px] font-black uppercase tracking-widest border border-red-100 hover:bg-red-600 hover:text-white transition-all duration-300">
                    Deactivate Account
                </button>
            </div>
        </div>
    );

    return (
        <div className='space-y-6'>
            {/* Back Button & Title */}
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                    <button
                        onClick={() => setCurrentView(provider.isPending ? 'pending-providers' : 'providers')}
                        className='p-2 bg-white border border-homefix-border rounded-xl text-homefix-primary hover:bg-homefix-primary hover:text-white transition-all'
                    >
                        <ChevronLeft className='w-5 h-5' />
                    </button>
                    <div className='bg-white border border-homefix-border rounded-xl px-6 py-3 shadow-sm'>
                        <h2 className='text-lg font-bold text-homefix-primary tracking-tight'>Provider Details</h2>
                    </div>
                </div>

                {provider.isPending && (
                    <div className='flex gap-3'>
                        <button
                            onClick={() => onReject(provider.id)}
                            className='flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-xl text-xs font-black uppercase tracking-widest border border-red-100 hover:bg-red-600 hover:text-white transition-all'
                        >
                            <XCircle className='w-4 h-4' /> Reject
                        </button>
                        <button
                            onClick={() => onApprove(provider.id)}
                            className='flex items-center gap-2 px-6 py-3 bg-homefix-primary text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all'
                        >
                            <CheckCircle className='w-4 h-4' /> Approve Provider
                        </button>
                    </div>
                )}
            </div>

            {/* Main Card */}
            <div className='bg-white border border-homefix-border rounded-3xl overflow-hidden shadow-premium'>
                {/* Header Section */}
                <div className='p-8 bg-gradient-to-r from-homefix-primary/5 to-transparent border-b border-homefix-border'>
                    <div className='flex flex-wrap items-center gap-6'>
                        <div className='w-24 h-24 rounded-2xl bg-homefix-primary flex items-center justify-center text-white text-3xl font-black shadow-xl ring-4 ring-white'>
                            {provider.name?.charAt(0)}
                        </div>
                        <div className='space-y-2'>
                            <div className='flex items-center gap-3'>
                                <h1 className='text-2xl font-black text-homefix-primary tracking-tight'>{provider.name}</h1>
                                <span className={`px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-lg ${provider.isPending ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                                    {provider.isPending ? 'Pending Approval' : 'Verified Provider'}
                                </span>
                            </div>
                            <div className='flex flex-wrap gap-4 items-center'>
                                <div className='flex items-center gap-2 text-xs text-gray-500 font-bold'>
                                    <Briefcase className='w-4 h-4 text-homefix-primary/60' /> {provider.providerType}
                                </div>
                                <div className='flex items-center gap-2 text-xs text-gray-500 font-bold'>
                                    <Mail className='w-4 h-4 text-homefix-primary/60' /> {provider.email || 'info@provider.com'}
                                </div>
                                <div className='flex items-center gap-2 text-xs text-gray-500 font-bold'>
                                    <Phone className='w-4 h-4 text-homefix-primary/60' /> {provider.contactNumber}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className='px-8 border-b border-homefix-border bg-gray-50/50 overflow-x-auto overflow-y-hidden'>
                    <div className='flex items-center gap-8'>
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex items-center gap-2 py-5 text-xs font-black whitespace-nowrap uppercase tracking-widest border-b-2 transition-all relative ${activeTab === tab.id
                                            ? 'border-homefix-primary text-homefix-primary'
                                            : 'border-transparent text-gray-400 hover:text-homefix-primary/60'
                                        }`}
                                >
                                    <Icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-homefix-primary' : 'text-gray-300'}`} />
                                    {tab.label}
                                    {activeTab === tab.id && <div className="absolute -bottom-[2px] left-0 w-full h-0.5 bg-homefix-primary rounded-full"></div>}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Content Section */}
                <div className='p-8 bg-gray-50/20'>
                    {activeTab === 'overview' && renderOverview()}
                    {activeTab === 'services' && renderServices()}
                    {activeTab === 'bookings' && renderBookings()}
                    {activeTab === 'reviews' && renderReviews()}
                    {activeTab === 'settings' && renderSettings()}
                </div>
            </div>
        </div>
    );
};

const InfoItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-4 py-2 group">
        <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center group-hover:bg-homefix-primary/10 transition-colors">
            <Icon className="w-5 h-5 text-gray-400 group-hover:text-homefix-primary transition-colors" />
        </div>
        <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{label}</p>
            <p className="text-sm font-black text-homefix-primary tracking-tight">{value}</p>
        </div>
    </div>
);

export default ProviderDetails;
