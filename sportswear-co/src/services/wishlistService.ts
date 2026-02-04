import axiosClient from '../api/axiosClient';
import { Wishlist } from '../../types';

const wishlistService = {
    getWishlist: (): Promise<Wishlist[]> => {
        return axiosClient.get('/wishlist');
    },
    addToWishlist: (productId: string): Promise<Wishlist> => {
        return axiosClient.post(`/wishlist/${productId}`);
    },
    removeFromWishlist: (productId: string): Promise<void> => {
        return axiosClient.delete(`/wishlist/${productId}`);
    }
};

export default wishlistService;
