import axiosClient from '../api/axiosClient';

export interface Payment {
    id: string;
    orderId: string;
    amount: number;
    currency: string;
    paymentMethod: string;
    paymentStatus: string;
    transactionId?: string;
    createdAt: string;
    completedAt?: string;
}

const paymentService = {
    getPaymentStatus: (paymentId: string): Promise<Payment> => {
        return axiosClient.get(`/payments/${paymentId}`);
    }
};

export default paymentService;
