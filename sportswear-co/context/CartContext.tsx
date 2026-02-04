import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Product } from '../types';

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (product: Product, size: string, color: string) => void;
    removeFromCart: (itemId: string) => void;
    updateQuantity: (itemId: string, change: number) => void;
    clearCart: () => void;
    getCartTotal: () => number;
    getCartCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [cartItems, setCartItems] = useState<CartItem[]>(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            try {
                const parsed = JSON.parse(savedCart);
                // Sanitize: 
                // 1. item.product must exist
                // 2. item.product.id must be a string > 10 chars (likely a GUID)
                return parsed.filter((item: CartItem) =>
                    item &&
                    item.product &&
                    item.product.id &&
                    typeof item.product.id === 'string' &&
                    item.product.id.length > 20 // GUID is 36, safe margin
                );
            } catch (e) {
                console.error("Failed to parse cart", e);
                return [];
            }
        }
        return [];
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product: Product, size: string, color: string) => {
        setCartItems((prev) => {
            const existingItemIndex = prev.findIndex(
                (item) => item.product.id === product.id && item.size === size && item.color === color
            );

            if (existingItemIndex > -1) {
                // Item exists, increment quantity
                const newCart = [...prev];
                newCart[existingItemIndex].quantity += 1;
                return newCart;
            } else {
                // New item
                const newItem: CartItem = {
                    id: `${product.id}-${size}-${color}`,
                    product,
                    quantity: 1,
                    size,
                    color,
                };
                return [...prev, newItem];
            }
        });
    };

    const removeFromCart = (itemId: string) => {
        setCartItems((prev) => prev.filter((item) => item.id !== itemId));
    };

    const updateQuantity = (itemId: string, change: number) => {
        setCartItems((prev) =>
            prev.map((item) => {
                if (item.id === itemId) {
                    const newQuantity = Math.max(1, item.quantity + change);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            })
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getCartTotal = () => {
        return cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
    };

    const getCartCount = () => {
        return cartItems.reduce((count, item) => count + item.quantity, 0);
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                getCartTotal,
                getCartCount,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
