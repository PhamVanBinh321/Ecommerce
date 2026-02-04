import { useState, useEffect, useCallback } from 'react';
import wishlistService from '../services/wishlistService';
import { useAuth } from '../../context/AuthContext';
import { Wishlist } from '../../types';

export const useWishlist = () => {
    const { user } = useAuth();
    const [wishlist, setWishlist] = useState<Wishlist[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchWishlist = useCallback(async () => {
        if (!user) {
            setWishlist([]);
            return;
        }
        try {
            setLoading(true);
            const data = await wishlistService.getWishlist();
            setWishlist(data);
        } catch (error) {
            console.error("Failed to fetch wishlist", error);
        } finally {
            setLoading(false);
        }
    }, [user]);

    useEffect(() => {
        fetchWishlist();
    }, [fetchWishlist]);

    const isInWishlist = useCallback((productId: string) => {
        return wishlist.some(item => item.productId === productId);
    }, [wishlist]);

    const toggleWishlist = useCallback(async (productId: string) => {
        if (!user) {
            alert("Please login to use wishlist");
            return;
        }

        // Optimistic update
        const isCurrentlyIn = isInWishlist(productId);

        try {
            if (isCurrentlyIn) {
                // Remove
                setWishlist(prev => prev.filter(item => item.productId !== productId));
                await wishlistService.removeFromWishlist(productId);
            } else {
                // Add - Note: We might ideally want the full backend response object here
                // For optimistic UI we can mock it or just wait for re-fetch if needed
                // But let's verify with backend call first to be safe or just call API
                // For smoother UX, let's call API and then refresh or update state
                // To be simple and robust:
                await wishlistService.addToWishlist(productId);
                fetchWishlist(); // Refresh list to get consistent state
            }
        } catch (error) {
            console.error("Failed to toggle wishlist", error);
            fetchWishlist(); // Revert on error
            alert("Failed to update wishlist");
        }
    }, [user, isInWishlist, fetchWishlist]);

    return {
        wishlist,
        loading,
        isInWishlist,
        toggleWishlist,
        refreshWishlist: fetchWishlist
    };
};
