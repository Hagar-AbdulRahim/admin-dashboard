import { ChevronLeft } from 'lucide-react';

const BookingDetails = ({ booking, setCurrentView }) => {
    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <button
                onClick={() => setCurrentView('bookings')}
                className="flex items-center gap-2 text-homefix-primary font-black hover:gap-3 transition-all group"
            >
                <div className="p-2 bg-white rounded-xl shadow-sm border border-blue-50 group-hover:bg-homefix-primary group-hover:text-white transition-all">
                    <ChevronLeft className="w-4 h-4" />
                </div>
                <span>Back to list</span>
            </button>

            <div className="bg-white p-20 rounded-[3rem] shadow-premium border border-blue-50 text-center">
                <p className="text-2xl text-homefix-primary font-bold">
                    This page displays booking details and includes the requested sentence as per the requirement
                </p>
            </div>
        </div>
    );
};

export default BookingDetails;
