import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { X, Check, XCircle, AlertTriangle, Info } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
    id: string;
    message: string;
    type: ToastType;
}

interface ToastContextType {
    showToast: (message: string, type: ToastType) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const showToast = useCallback((message: string, type: ToastType) => {
        const id = Math.random().toString(36).substring(2, 9);
        setToasts((prev) => [...prev, { id, message, type }]);

        setTimeout(() => {
            setToasts((prev) => prev.filter((toast) => toast.id !== id));
        }, 4000); // 4 seconds duration
    }, []);

    const removeToast = (id: string) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    };

    const getToastStyles = (type: ToastType) => {
        switch (type) {
            case 'success':
                return {
                    icon: <Check key="check" size={20} className="text-white" />,
                    iconBg: 'bg-green-500',
                    barColor: 'bg-green-500',
                };
            case 'error':
                return {
                    icon: <XCircle key="x" size={20} className="text-white" />,
                    iconBg: 'bg-red-500',
                    barColor: 'bg-red-500',
                };
            case 'info':
            default:
                return {
                    icon: <Info key="info" size={20} className="text-white" />,
                    iconBg: 'bg-blue-500',
                    barColor: 'bg-blue-500',
                };
        }
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {/* Toast Container */}
            <div className="fixed top-24 right-4 z-50 flex flex-col gap-4 pointer-events-none">
                {toasts.map((toast) => {
                    const styles = getToastStyles(toast.type);

                    return (
                        <div
                            key={toast.id}
                            className="pointer-events-auto relative flex items-center w-80 bg-white rounded-lg shadow-xl overflow-hidden animate-slide-in-right transform transition-all duration-300 hover:scale-[1.02]"
                        >
                            {/* Icon Section */}
                            <div className={`flex items-center justify-center w-12 h-full min-h-[4rem] ${styles.iconBg}`}>
                                {styles.icon}
                            </div>

                            {/* Content Section */}
                            <div className="flex-1 px-4 py-3">
                                <h4 className="font-bold text-gray-900 capitalize text-sm">{toast.type}</h4>
                                <p className="text-sm text-gray-600 mt-0.5">{toast.message}</p>
                            </div>

                            {/* Close Button */}
                            <button
                                onClick={() => removeToast(toast.id)}
                                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors p-1"
                            >
                                <X size={14} />
                            </button>

                            {/* Progress Bar */}
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-100">
                                <div
                                    className={`h-full ${styles.barColor}`}
                                    style={{ animation: 'progress 4s linear forwards' }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (context === undefined) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};
