import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [onClose, duration]);

    const bgColor = type === 'success' ? 'bg-homefix-success' : 'bg-homefix-alert';

    return (
        <div className={`fixed bottom-8 right-8 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl text-white shadow-2xl animate-in slide-in-from-right-10 duration-500 ${bgColor}`}>
            {type === 'success' ? (
                <CheckCircle className="w-5 h-5 text-white" />
            ) : (
                <AlertCircle className="w-5 h-5 text-white" />
            )}
            <p className="text-sm font-bold tracking-tight">{message}</p>
            <button
                onClick={onClose}
                className="ml-2 p-1 hover:bg-white/20 rounded-lg transition-colors"
            >
                <X className="w-4 h-4" />
            </button>
        </div>
    );
};

export default Toast;
