import { useState } from 'react';
import { Eye, Trash2, Search, Filter, MoreVertical, ChevronLeft, ChevronRight } from 'lucide-react';

const BookingsList = ({ bookings, onDeleteBooking, onViewDetails, setCurrentView }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');

    const filteredBookings = bookings.filter(booking => {
        const matchesSearch =
            booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
            booking.provider.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = statusFilter === 'ALL' || booking.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case 'Accepted': return 'bg-homefix-success/10 text-homefix-success';
            case 'Pending': return 'bg-homefix-warning/10 text-homefix-warning';
            case 'Cancelled': return 'bg-homefix-alert/10 text-homefix-alert';
            case 'Completed': return 'bg-gray-100 text-gray-600';
            default: return 'bg-gray-100 text-gray-600';
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-black text-homefix-primary tracking-tight">Booking List</h1>
                    <p className="text-sm text-homefix-primary/60 font-medium">Manage and track all service bookings</p>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-blue-50/50 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <select className="bg-homefix-bg border-none text-sm font-bold text-homefix-primary px-4 py-2.5 rounded-xl focus:ring-2 focus:ring-homefix-primary/20 outline-none transition-all">
                        <option>No Action</option>
                        <option>Bulk Delete</option>
                    </select>
                    <button className="bg-homefix-primary text-white text-sm font-black px-6 py-2.5 rounded-xl hover:bg-homefix-primary-dark transition-all shadow-md active:scale-95">
                        Apply
                    </button>
                </div>

                <div className="flex items-center gap-3 flex-1 max-w-md">
                    <div className="relative flex-1">
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="absolute left-0 top-0 h-full bg-transparent border-r border-blue-100 text-xs font-bold text-homefix-primary px-3 rounded-l-xl outline-none"
                        >
                            <option value="ALL">ALL</option>
                            <option value="Accepted">Accepted</option>
                            <option value="Pending">Pending</option>
                            <option value="Cancelled">Cancelled</option>
                            <option value="Completed">Completed</option>
                        </select>
                        <input
                            type="text"
                            placeholder="Search bookings..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-homefix-bg border-none pl-24 pr-12 py-2.5 rounded-xl text-sm font-medium text-homefix-primary placeholder:text-homefix-primary/30 focus:ring-2 focus:ring-homefix-primary/20 outline-none transition-all"
                        />
                        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-homefix-primary/40" />
                    </div>
                </div>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-3xl shadow-premium border border-blue-50/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-homefix-primary text-white">
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest border-r border-white/10">Booking ID</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest border-r border-white/10">Service</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest border-r border-white/10">Booking Date & Time</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest border-r border-white/10">Provider</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest border-r border-white/10">Customer</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest border-r border-white/10">Payment Status</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest border-r border-white/10">Total Amount</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest border-r border-white/10">Status</th>
                                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-blue-50">
                            {filteredBookings.length > 0 ? (
                                filteredBookings.map((booking) => (
                                    <tr key={booking.id} className="hover:bg-homefix-light/30 transition-colors group">
                                        <td className="px-6 py-4 text-sm font-bold text-homefix-primary/80">{booking.id}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-homefix-primary">{booking.service}</td>
                                        <td className="px-6 py-4 text-sm font-medium text-homefix-primary/70">{booking.dateTime}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-homefix-primary/80">{booking.provider}</td>
                                        <td className="px-6 py-4 text-sm font-bold text-homefix-primary/80">{booking.customer}</td>
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-black text-homefix-primary/60 uppercase tracking-tighter">{booking.paymentStatus}</span>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-black text-homefix-primary">{booking.totalAmount}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${getStatusColor(booking.status)}`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => onViewDetails(booking)}
                                                    className="p-2 bg-homefix-light text-homefix-primary rounded-lg hover:bg-homefix-primary hover:text-white transition-all shadow-sm"
                                                    title="View Details"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => onDeleteBooking(booking.id)}
                                                    className="p-2 bg-red-50 text-homefix-alert rounded-lg hover:bg-homefix-alert hover:text-white transition-all shadow-sm"
                                                    title="Delete Booking"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="9" className="px-6 py-12 text-center text-homefix-primary/40 font-bold italic">
                                        No bookings found matching your search.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Footer */}
                <div className="p-6 bg-gray-50/50 border-t border-blue-50 flex items-center justify-between">
                    <p className="text-xs font-bold text-homefix-primary/50">
                        Showing <span className="text-homefix-primary">1</span> to <span className="text-homefix-primary">{filteredBookings.length}</span> of <span className="text-homefix-primary font-black">{filteredBookings.length}</span> Entries
                    </p>
                    <div className="flex items-center gap-2">
                        <button className="p-2 rounded-xl bg-white border border-blue-100 text-homefix-primary/40 hover:text-homefix-primary transition-all shadow-sm disabled:opacity-50">
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <div className="w-8 h-8 rounded-xl bg-homefix-primary text-white flex items-center justify-center text-xs font-black shadow-md">1</div>
                        <button className="p-2 rounded-xl bg-white border border-blue-100 text-homefix-primary/40 hover:text-homefix-primary transition-all shadow-sm">
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingsList;
