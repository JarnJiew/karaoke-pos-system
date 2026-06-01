// Product Types
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    categoryId: string;
    image: string;
    available: boolean;
}

// Category Types
export interface Category {
    id: string;
    name: string;
    icon: string;
}

// Room Types
export interface Room {
    id: string;
    number: number;
    capacity: number;
    status: 'available' | 'occupied' | 'reserved';
    x: number;
    y: number;
}

// Order Item Types
export interface OrderItem {
    id: string;
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    notes: string;
}

// Order Types
export interface Order {
    id: string;
    roomId: string;
    items: OrderItem[];
    status: 'pending' | 'preparing' | 'ready' | 'completed';
    createdAt: Date;
    totalAmount: number;
}

// Cart Types
export interface CartItem extends OrderItem {
    productImage: string;
}

export interface Cart {
    items: CartItem[];
    totalAmount: number;
    itemCount: number;
}

// Navigation Types
export interface NavItem {
    id: string;
    label: string;
    icon: string;
    href: string;
}
