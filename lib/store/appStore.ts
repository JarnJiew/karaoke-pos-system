import { create } from 'zustand';
import { rooms as initialRooms, sampleOrders } from '@/lib/data/mock';
import { supabase } from '@/lib/supabase/client';
import { CartItem, Order, Product, Room } from '@/lib/types';

interface AppStore {
    rooms: Room[];
    orders: Order[];
    selectedOrderId: string | null;
    cartItems: CartItem[];
    currentRoomId: string;
    loading: boolean;
    setLoading: (isLoading: boolean) => void;
    setRooms: (rooms: Room[]) => void;
    setOrders: (orders: Order[]) => void;
    setCurrentRoomId: (roomId: string) => void;
    setSelectedOrderId: (orderId: string | null) => void;
    updateRoomStatus: (roomId: string, status: Room['status']) => Promise<void>;
    createOrder: (roomId: string, items: CartItem[], totalAmount: number) => Promise<void>;
    updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;
    removeOrder: (orderId: string) => Promise<void>;
    addToCart: (product: Product) => void;
    updateCartQuantity: (itemId: string, quantity: number) => void;
    removeFromCart: (itemId: string) => void;
    clearCart: () => void;
}

function createCartItem(product: Product): CartItem {
    return {
        id: `cart-item-${product.id}`,
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        quantity: 1,
        price: product.price,
        notes: '',
    };
}

function normalizeOrderRow(row: any): Order {
    return {
        id: row.id,
        roomId: row.room_id,
        status: row.status,
        createdAt: new Date(row.created_at),
        totalAmount: Number(row.total_amount),
        items: Array.isArray(row.order_items)
            ? row.order_items.map((item: any) => ({
                id: item.id,
                productId: item.product_id,
                productName: item.product_name,
                quantity: item.quantity,
                price: Number(item.price),
                notes: item.notes || '',
            }))
            : [],
    };
}

export const useAppStore = create<AppStore>()((set, get) => ({
    rooms: initialRooms,
    orders: sampleOrders,
    selectedOrderId: null,
    cartItems: [],
    currentRoomId: initialRooms[0]?.id ?? 'room-1',
    loading: false,
    setLoading: (loading) => set({ loading }),
    setRooms: (rooms) => set({ rooms }),
    setOrders: (orders) => set({ orders }),
    setCurrentRoomId: (roomId) => set({ currentRoomId: roomId }),
    setSelectedOrderId: (orderId) => set({ selectedOrderId: orderId }),
    updateRoomStatus: async (roomId, status) => {
        const { error } = await supabase
            .from('rooms')
            .update({ status })
            .eq('id', roomId);
        if (error) {
            console.warn('Failed to update room status:', error.message);
            return;
        }
        set((state) => ({
            rooms: state.rooms.map((room) =>
                room.id === roomId ? { ...room, status } : room
            ),
        }));
    },
    createOrder: async (roomId, items, totalAmount) => {
        const orderId = `order-${Date.now()}`;
        const orderPayload = {
            id: orderId,
            room_id: roomId,
            status: 'pending',
            total_amount: totalAmount,
            created_at: new Date().toISOString(),
            order_items: items.map((item) => ({
                id: item.id,
                product_id: item.productId,
                product_name: item.productName,
                quantity: item.quantity,
                price: item.price,
                notes: item.notes,
            })),
        };

        const { error } = await supabase.from('orders').insert(orderPayload);
        if (error) {
            console.warn('Failed to create order:', error.message);
        }
    },
    updateOrderStatus: async (orderId, status) => {
        const { error } = await supabase.from('orders').update({ status }).eq('id', orderId);
        if (error) {
            console.warn('Failed to update order status:', error.message);
            return;
        }
        set((state) => ({
            orders: state.orders.map((order) =>
                order.id === orderId ? { ...order, status } : order
            ),
        }));
    },
    removeOrder: async (orderId) => {
        const { error: itemsError } = await supabase.from('order_items').delete().eq('order_id', orderId);
        if (itemsError) {
            console.warn('Failed to delete order items:', itemsError.message);
        }
        const { error } = await supabase.from('orders').delete().eq('id', orderId);
        if (error) {
            console.warn('Failed to delete order:', error.message);
            return;
        }
        set((state) => ({ orders: state.orders.filter((order) => order.id !== orderId) }));
    },
    addToCart: (product) =>
        set((state) => {
            const existing = state.cartItems.find((item) => item.productId === product.id);
            if (existing) {
                return {
                    cartItems: state.cartItems.map((item) =>
                        item.productId === product.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }
            return {
                cartItems: [...state.cartItems, createCartItem(product)],
            };
        }),
    updateCartQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
            get().removeFromCart(itemId);
            return;
        }
        set((state) => ({
            cartItems: state.cartItems.map((item) =>
                item.id === itemId ? { ...item, quantity } : item
            ),
        }));
    },
    removeFromCart: (itemId) =>
        set((state) => ({ cartItems: state.cartItems.filter((item) => item.id !== itemId) })),
    clearCart: () => set({ cartItems: [] }),
}));
