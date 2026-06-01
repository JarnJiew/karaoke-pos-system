'use client';

import { useMemo, useState } from 'react';
import { categories, products } from '@/lib/data/mock';
import { useAppStore } from '@/lib/store/appStore';
import { CategoryTabs } from '@/components/customer/CategoryTabs';
import { CustomerCartBar } from '@/components/customer/CustomerCartBar';
import { CustomerHeader } from '@/components/customer/CustomerHeader';
import { ProductTile } from '@/components/customer/ProductTile';
import { RoomStatusCard } from '@/components/customer/RoomStatusCard';
import { Product } from '@/lib/types';

export default function CustomerApp() {
    const [activeCategory, setActiveCategory] = useState(categories[0]?.id || '');
    const cartItems = useAppStore((state) => state.cartItems);
    const addToCart = useAppStore((state) => state.addToCart);
    const updateCartQuantity = useAppStore((state) => state.updateCartQuantity);
    const removeFromCart = useAppStore((state) => state.removeFromCart);
    const clearCart = useAppStore((state) => state.clearCart);
    const addOrder = useAppStore((state) => state.addOrder);
    const updateRoomStatus = useAppStore((state) => state.updateRoomStatus);
    const rooms = useAppStore((state) => state.rooms);
    const currentRoomId = useAppStore((state) => state.currentRoomId);

    const currentRoom = useMemo(
        () => rooms.find((room) => room.id === currentRoomId) ?? rooms[0],
        [rooms, currentRoomId]
    );

    const filteredProducts = useMemo(
        () => products.filter((product) => product.categoryId === activeCategory),
        [activeCategory]
    );

    const totalAmount = useMemo(
        () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
        [cartItems]
    );

    const itemCount = useMemo(
        () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
        [cartItems]
    );

    const handleAddToCart = (product: Product) => {
        addToCart(product);
    };

    const handleCheckout = () => {
        if (itemCount === 0 || !currentRoom) {
            alert('Add items to the cart first.');
            return;
        }

        const newOrder = {
            id: `order-${Date.now()}`,
            roomId: currentRoom.id,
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
            totalAmount,
        };

        addOrder(newOrder);
        clearCart();
        updateRoomStatus(currentRoom.id, 'occupied');
        alert(`Order sent for Room ${currentRoom.number}!`);
    };

    const handleCallStaff = () => {
        alert('A staff request has been sent to your room.');
    };

    const handleExtendTime = () => {
        alert('Extend time request sent.');
    };

    return (
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.18),_transparent_25%)] text-white">
            <div className="mx-auto max-w-6xl px-4 pb-32 pt-6 sm:px-6">
                <CustomerHeader
                    room={currentRoom}
                    itemCount={itemCount}
                    totalAmount={totalAmount}
                />

                <RoomStatusCard
                    roomName={`Room ${currentRoom?.number ?? '—'}`}
                    currentTimer="00:12:45"
                    orderStatus={currentRoom?.status === 'occupied' ? 'Occupied' : 'Ready to order'}
                    onCallStaff={handleCallStaff}
                    onExtendTime={handleExtendTime}
                />

                <section className="space-y-5 pb-8">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <p className="text-sm text-cyan-300 uppercase tracking-[0.2em]">
                                Karaoke Room Menu
                            </p>
                            <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                                Browse drinks and bites
                            </h2>
                        </div>
                        <div className="hidden rounded-3xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-100 sm:block">
                            Touch-friendly ordering for your room.
                        </div>
                    </div>

                    <CategoryTabs
                        categories={categories}
                        activeCategory={activeCategory}
                        onCategoryChange={setActiveCategory}
                    />

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredProducts.map((product) => (
                            <ProductTile
                                key={product.id}
                                product={product}
                                onAddToCart={handleAddToCart}
                            />
                        ))}
                    </div>
                </section>
            </div>

            <CustomerCartBar
                items={cartItems}
                totalAmount={totalAmount}
                itemCount={itemCount}
                onCheckout={handleCheckout}
                onQuantityChange={updateCartQuantity}
                onRemoveItem={removeFromCart}
            />
        </div>
    );
}
