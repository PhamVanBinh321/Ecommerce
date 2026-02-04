import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, XCircle, AlertCircle, Home, Package } from 'lucide-react';

const PaymentCallback: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [status, setStatus] = useState<'success' | 'error' | 'cancel' | null>(null);

    useEffect(() => {
        const paymentStatus = searchParams.get('payment');
        if (paymentStatus === 'success') {
            setStatus('success');
        } else if (paymentStatus === 'error') {
            setStatus('error');
        } else if (paymentStatus === 'cancel') {
            setStatus('cancel');
        }
    }, [searchParams]);

    const renderContent = () => {
        switch (status) {
            case 'success':
                return (
                    <div className="text-center">
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle size={48} />
                        </div>
                        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Payment Successful!</h1>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Your payment has been processed successfully. Your order is being prepared for shipment.
                        </p>
                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={() => navigate('/profile')}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all flex items-center gap-2"
                            >
                                <Package size={20} />
                                View My Orders
                            </button>
                            <button
                                onClick={() => navigate('/')}
                                className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-3 px-6 rounded-xl transition-all flex items-center gap-2"
                            >
                                <Home size={20} />
                                Back to Home
                            </button>
                        </div>
                    </div>
                );

            case 'error':
                return (
                    <div className="text-center">
                        <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <XCircle size={48} />
                        </div>
                        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Payment Failed</h1>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Unfortunately, your payment could not be processed. Please try again or use a different payment method.
                        </p>
                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={() => navigate('/cart')}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
                            >
                                Try Again
                            </button>
                            <button
                                onClick={() => navigate('/')}
                                className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-3 px-6 rounded-xl transition-all flex items-center gap-2"
                            >
                                <Home size={20} />
                                Back to Home
                            </button>
                        </div>
                    </div>
                );

            case 'cancel':
                return (
                    <div className="text-center">
                        <div className="w-20 h-20 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <AlertCircle size={48} />
                        </div>
                        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Payment Cancelled</h1>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            You have cancelled the payment. Your order is still pending and can be completed later.
                        </p>
                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={() => navigate('/cart')}
                                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
                            >
                                Return to Checkout
                            </button>
                            <button
                                onClick={() => navigate('/')}
                                className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-bold py-3 px-6 rounded-xl transition-all flex items-center gap-2"
                            >
                                <Home size={20} />
                                Back to Home
                            </button>
                        </div>
                    </div>
                );

            default:
                return (
                    <div className="text-center">
                        <p className="text-gray-600">Processing payment status...</p>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
            <div className="max-w-2xl w-full bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                {renderContent()}
            </div>
        </div>
    );
};

export default PaymentCallback;
