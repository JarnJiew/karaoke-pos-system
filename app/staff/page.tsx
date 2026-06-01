'use client';

import { useMemo, useState, useRef } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { FloorLayout } from '@/components/tables/FloorLayout';
import { MenuGrid } from '@/components/menu/MenuGrid';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { OrderPanel } from '@/components/orders/OrderPanel';
import { useAppStore } from '@/lib/store/appStore';
import { Product } from '@/lib/types';
import { categories, products } from '@/lib/data/mock';

export default function StaffDashboard() {
    const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
    const orderCounterRef = useRef(0);
    const rooms = useAppStore((state) => state.rooms);
    const orders = useAppStore((state) => state.orders);
    const cartItems = useAppStore((state) => state.cartItems);
    const addToCart = useAppStore((state) => state.addToCart);
    const updateCartQuantity = useAppStore((state) => state.updateCartQuantity);
    const removeFromCart = useAppStore((state) => state.removeFromCart);
    const clearCart = useAppStore((state) => state.clearCart);
    const addOrder = useAppStore((state) => state.addOrder);
    const updateRoomStatus = useAppStore((state) => state.updateRoomStatus);
    const setSelectedOrderId = useAppStore((state) => state.setSelectedOrderId);


    const cartTotal = useMemo(
        () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
        [cartItems]
    );

    const handleAddToCart = (product: Product) => {
        addToCart(product);
    };

    const handleCheckout = () => {
        if (cartItems.length === 0 || !selectedRoomId) {
            alert('Please select a room and add items to cart');
            return;
        }

        const newOrder = {
            id: `order-${++orderCounterRef.current}`,
            roomId: selectedRoomId,
            items: cartItems.map((item) => ({
                id: item.id,
                productId: item.productId,
                productName: item.productName,
                quantity: item.quantity,
                price: item.price,
                notes: item.notes,
            })),
            status: 'pending' as const,
            createdAt: new Date(),
            totalAmount: cartTotal,
        };

        addOrder(newOrder);
        clearCart();
        const roomNumber = selectedRoom?.number ?? selectedRoomId?.replace(/^room-/, '');
        setSelectedRoomId(null);

        alert(`Order placed for Room ${roomNumber}!`);
    };

    const selectedRoom = rooms.find((r) => r.id === selectedRoomId);

    const handleRoomStatusChange = (status: 'available' | 'occupied' | 'reserved') => {
        if (!selectedRoomId) {
            alert('Select a room to update its status.');
            return;
        }
        updateRoomStatus(selectedRoomId, status);
    };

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
                        items={cartItems}
                        totalAmount={cartTotal}
                        onQuantityChange={updateCartQuantity}
                        onRemoveItem={removeFromCart}
                        onCheckout={handleCheckout}
                    />

                    <OrderPanel orders={orders} onOrderSelect={setSelectedOrderId} />

                    {selectedRoom && (
                        <div className="space-y-4 rounded-xl border border-gray-700 bg-gray-900/80 p-5">
                            <div>
                                <h4 className="font-bold text-white mb-2">Selected Room</h4>
                                <p className="text-lg text-blue-400 font-bold">
                                    Room {selectedRoom.number}
                                </p>
                                <p className="text-sm text-gray-400 mt-1">
                                    Capacity: {selectedRoom.capacity} people
                                </p>
                                <p className="mt-2 inline-flex rounded-full bg-blue-500/15 px-3 py-1 text-sm font-semibold text-cyan-200">
                                    {selectedRoom.status}
                                </p>
                            </div>
                            <div className="grid gap-2 sm:grid-cols-3">
                                <button
                                    className="rounded-2xl bg-cyan-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500"
                                    onClick={() => handleRoomStatusChange('occupied')}
                                >
                                    Set Occupied
                                </button>
                                <button
                                    className="rounded-2xl bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
                                    onClick={() => handleRoomStatusChange('reserved')}
                                >
                                    Set Reserved
                                </button>
                                <button
                                    className="rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
                                    onClick={() => handleRoomStatusChange('available')}
                                >
                                    Set Available
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
