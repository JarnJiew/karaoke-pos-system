'use client';

import { useState, useCallback } from 'react';
import { Order } from '@/lib/types';

export function useOrders(initialOrders: Order[] = []) {
    const [orders, setOrders] = useState<Order[]>(initialOrders);
    const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

    const addOrder = useCallback((order: Order) => {
        setOrders((prevOrders) => [...prevOrders, order]);
        setSelectedOrderId(order.id);
    }, []);

    const updateOrderStatus = useCallback(
        (orderId: string, status: Order['status']) => {
            setOrders((prevOrders) =>
                prevOrders.map((order) =>
                    order.id === orderId ? { ...order, status } : order
                )
            );
        },
        []
    );

    const removeOrder = useCallback((orderId: string) => {
        setOrders((prevOrders) => prevOrders.filter((order) => order.id !== orderId));
        if (selectedOrderId === orderId) {
            setSelectedOrderId(null);
        }
    }, [selectedOrderId]);

    const selectedOrder = orders.find((order) => order.id === selectedOrderId) || null;

    return {
        orders,
        selectedOrder,
        selectedOrderId,
        addOrder,
        updateOrderStatus,
        removeOrder,
        setSelectedOrderId,
    };
}
