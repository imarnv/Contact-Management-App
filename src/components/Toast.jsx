import React, { useEffect } from 'react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 5000);

        return () => clearTimeout(timer);
    }, [onClose]);

    const baseClasses = "fixed bottom-5 right-5 flex items-center p-4 mb-4 text-sm rounded-lg shadow-lg border transition-all duration-300 transform translate-y-0 opacity-100";
    const typeClasses = type === 'success'
        ? "text-green-800 border-green-200 bg-green-50"
        : "text-red-800 border-red-200 bg-red-50";

    return (
        <div className={`${baseClasses} ${typeClasses}`} role="alert">
            <div className="inline-flex items-center justify-center flex-shrink-0 w-8 h-8 rounded-lg">
                {type === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                )}
            </div>
            <div className="ml-3 text-sm font-medium mr-8">{message}</div>
            <button
                type="button"
                onClick={onClose}
                className={`ml-auto -mx-1.5 -my-1.5 rounded-lg p-1.5 inline-flex h-8 w-8 hover:bg-opacity-20 focus:ring-2 focus:ring-offset-2 ${type === 'success' ? 'hover:bg-green-200 focus:ring-green-500 text-green-600' : 'hover:bg-red-200 focus:ring-red-500 text-red-600'}`}
                aria-label="Close"
            >
                <span className="sr-only">Close</span>
                <X className="w-5 h-5" />
            </button>
        </div>
    );
};

export default Toast;
