'use client';

import { useState, useRef } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { FloorLayout } from '@/components/tables/FloorLayout';
import { MenuGrid } from '@/components/menu/MenuGrid';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { OrderPanel } from '@/components/orders/OrderPanel';
import { useCart } from '@/hooks/useCart';
import { useOrders } from '@/hooks/useOrders';
import { categories, products, rooms, sampleOrders } from '@/lib/data/mock';
import { Order } from '@/lib/types';

export default function StaffDashboard() {
    const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
    const orderCounterRef = useRef(0);
    const cart = useCart();
    const orders = useOrders(sampleOrders);

    const handleAddToCart = (product: any) => {
        cart.addItem(product);
    };

    const handleCheckout = () => {
        if (cart.items.length === 0 || !selectedRoomId) {
            alert('Please select a room and add items to cart');
            return;
        }

        const newOrder: Order = {
            id: `order-${++orderCounterRef.current}`,
            roomId: selectedRoomId,
            items: cart.items.map((item) => ({
                id: item.id,
                productId: item.productId,
                productName: item.productName,
                quantity: item.quantity,
                price: item.price,
                notes: item.notes,
            })),
            status: 'pending',
            createdAt: new Date(),
            totalAmount: cart.totalAmount,
        };

        orders.addOrder(newOrder);
        cart.clearCart();
        const roomNumber = selectedRoom?.number ?? selectedRoomId?.replace(/^room-/, '');
        setSelectedRoomId(null);

        alert(`Order placed for Room ${roomNumber}!`);
    };

    const selectedRoom = rooms.find((r) => r.id === selectedRoomId);

    return (
        <MainLayout>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 h-full overflow-hidden">
                <div className="lg:col-span-2 space-y-6 overflow-y-auto">
                    <FloorLayout tables={rooms} onTableSelect={setSelectedRoomId} />

                    <MenuGrid
                        products={products}
                        categories={categories}
                        onAddToCart={handleAddToCart}
                    />
                </div>

                <div className="space-y-6 overflow-y-auto">
                    <OrderSummary
                        items={cart.items}
                        totalAmount={cart.totalAmount}
                        onQuantityChange={cart.updateQuantity}
                        onRemoveItem={cart.removeItem}
                        onCheckout={handleCheckout}
                    />

                    <OrderPanel
                        orders={orders.orders}
                        onOrderSelect={orders.setSelectedOrderId}
                    />

                    {selectedRoom && (
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                            <h4 className="font-bold text-white mb-2">Selected Room</h4>
                            <p className="text-lg text-blue-400 font-bold">
                                Room {selectedRoom.number}
                            </p>
                            <p className="text-sm text-gray-400 mt-1">
                                Capacity: {selectedRoom.capacity} people
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
