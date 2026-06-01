import { create } from 'zustand';
import { rooms as initialRooms, sampleOrders } from '@/lib/data/mock';
import { CartItem, Order, Product, Room } from '@/lib/types';

interface AppStore {
  rooms: Room[];
  orders: Order[];
  selectedOrderId: string | null;
  cartItems: CartItem[];
  currentRoomId: string;
  setCurrentRoomId: (roomId: string) => void;
  setSelectedOrderId: (orderId: string | null) => void;
  updateRoomStatus: (roomId: string, status: Room['status']) => void;
  addToCart: (product: Product) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  removeOrder: (orderId: string) => void;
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

export const useAppStore = create<AppStore>()((set, get) => ({
  rooms: initialRooms,
  orders: sampleOrders,
  selectedOrderId: null,
  cartItems: [],
  currentRoomId: initialRooms[0]?.id ?? 'room-1',
  setCurrentRoomId: (roomId) => set({ currentRoomId: roomId }),
  setSelectedOrderId: (orderId) => set({ selectedOrderId: orderId }),
  updateRoomStatus: (roomId, status) =>
    set((state) => ({
      rooms: state.rooms.map((room) =>
        room.id === roomId ? { ...room, status } : room
      ),
    })),
  addToCart: (product) =>
    set((state) => {
      const existing = state.cartItems.find(
        (item) => item.productId === product.id
      );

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
    set((state) => ({
      cartItems: state.cartItems.filter((item) => item.id !== itemId),
    })),
  clearCart: () => set({ cartItems: [] }),
  addOrder: (order) =>
    set((state) => ({
      orders: [...state.orders, order],
    })),
  updateOrderStatus: (orderId, status) =>
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === orderId ? { ...order, status } : order
      ),
    })),
  removeOrder: (orderId) =>
    set((state) => ({
      orders: state.orders.filter((order) => order.id !== orderId),
    })),
}));
