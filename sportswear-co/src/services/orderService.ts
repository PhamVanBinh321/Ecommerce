import axiosClient from '../api/axiosClient';

export interface CheckoutItem {
    productId: string;
    quantity: number;
    size?: string;
    color?: string;
}

export enum PaymentMethod {
    Cash = 0,
    SePay = 1
}

// Match Backend DTO: CreateOrderRequest
export interface CreateOrderRequest {
    shippingAddress: string;
    phoneNumber: string;
    items: CheckoutItem[];
    paymentMethod: PaymentMethod;
}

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

export interface OrderItem {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
    size: string;
    color: string;
    imageUrl: string;
}

export interface Order {
    id: string;
    orderDate: string;
    totalAmount: number;
    status: string;
    shippingAddress: string;
    phoneNumber: string;
    items: OrderItem[];
    payment?: Payment;
}

export interface InitiatePaymentResponse {
    orderId: string;
    checkoutUrl?: string;
    paymentMethod: string;
    formFields?: Record<string, string>;
}

const orderService = {
    createOrder: (data: CreateOrderRequest): Promise<InitiatePaymentResponse> => {
        return axiosClient.post('/orders', data);
    },
    getMyOrders: (): Promise<Order[]> => {
        return axiosClient.get('/orders/my-orders');
    },
    getOrderById: (id: string): Promise<Order> => {
        return axiosClient.get(`/orders/${id}`);
    }
};

export default orderService;
