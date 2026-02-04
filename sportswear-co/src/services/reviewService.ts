import axiosClient from '../api/axiosClient';
import { Review } from '../../types';

export interface CreateReviewRequest {
    productId: string;
    rating: number;
    comment: string;
}

const reviewService = {
    getByProduct: (productId: string): Promise<Review[]> => {
        return axiosClient.get(`/reviews/product/${productId}`);
    },
    create: (data: CreateReviewRequest): Promise<Review> => {
        return axiosClient.post('/reviews', data);
    }
};

export default reviewService;
