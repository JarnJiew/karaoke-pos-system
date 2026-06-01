'use client';

import { useState, useCallback, useRef } from 'react';
import { CartItem, Product } from '@/lib/types';

export function useCart() {
    const [items, setItems] = useState<CartItem[]>([]);
    const idCounterRef = useRef(0);

    const addItem = useCallback((product: Product) => {
        setItems((prevItems) => {
            const existingItem = prevItems.find((item) => item.productId === product.id);

            if (existingItem) {
                return prevItems.map((item) =>
                    item.productId === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            const newItem: CartItem = {
                id: `cart-item-${++idCounterRef.current}`,
                productId: product.id,
                productName: product.name,
                productImage: product.image,
                quantity: 1,
                price: product.price,
                notes: '',
            };

            return [...prevItems, newItem];
        });
    }, []);

    const updateQuantity = useCallback((itemId: string, quantity: number) => {
        if (quantity <= 0) {
            removeItem(itemId);
            return;
        }

        setItems((prevItems) =>
            prevItems.map((item) =>
                item.id === itemId ? { ...item, quantity } : item
            )
        );
    }, []);

    const removeItem = useCallback((itemId: string) => {
        setItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
    }, []);

    const clearCart = useCallback(() => {
        setItems([]);
    }, []);

    const totalAmount = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        totalAmount,
        itemCount,
    };
}
