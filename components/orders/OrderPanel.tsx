'use client';

import { useState, useEffect } from 'react';
import { Order } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';

interface OrderPanelProps {
    orders: Order[];
    onOrderSelect: (orderId: string) => void;
}

const statusColors = {
    pending: 'warning',
    preparing: 'warning',
    ready: 'success',
    completed: 'success',
} as const;

const statusLabels = {
    pending: '⏳ Pending',
    preparing: '👨‍🍳 Preparing',
    ready: '✅ Ready',
    completed: '🎉 Completed',
};

export function OrderPanel({ orders, onOrderSelect }: OrderPanelProps) {
    const [formattedTimes, setFormattedTimes] = useState<Record<string, string>>({});
    const [isClient, setIsClient] = useState(false);

    // Format times only on client to avoid hydration mismatch
    useEffect(() => {
        setIsClient(true);
        const times: Record<string, string> = {};
        orders.forEach((order) => {
            times[order.id] = new Date(order.createdAt).toLocaleTimeString();
        });
        setFormattedTimes(times);
    }, [orders]);

    if (orders.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <h3 className="text-lg font-bold text-white">Active Orders</h3>
                </CardHeader>
                <CardBody>
                    <div className="flex items-center justify-center h-32 text-gray-400">
                        <p>No active orders</p>
                    </div>
                </CardBody>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <h3 className="text-lg font-bold text-white">
                    Active Orders ({orders.length})
                </h3>
            </CardHeader>
            <CardBody>
                <div className="space-y-3">
                    {orders.map((order) => (
                        <button
                            key={order.id}
                            onClick={() => onOrderSelect(order.id)}
                            className="w-full text-left p-4 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors duration-200 border border-gray-700 hover:border-blue-500"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-bold text-white">{order.roomId.replace(/^room-/, 'Room ')}</span>
                                <Badge variant={statusColors[order.status]}>
                                    {statusLabels[order.status]}
                                </Badge>
                            </div>
                            <div className="text-sm text-gray-400 mb-2">
                                {order.items.length} items • $
                                {order.totalAmount.toFixed(2)}
                            </div>
                            <div className="text-xs text-gray-500">
                                {isClient ? (formattedTimes[order.id] || 'Loading...') : '•••'}
                            </div>
                        </button>
                    ))}
                </div>
            </CardBody>
        </Card>
    );
}
