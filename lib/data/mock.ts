import { Category, Product, Room, Order, OrderItem } from '@/lib/types';

// Categories
export const categories: Category[] = [
    { id: '1', name: 'Appetizers', icon: '🥗' },
    { id: '2', name: 'Main Course', icon: '🍽️' },
    { id: '3', name: 'Desserts', icon: '🍰' },
    { id: '4', name: 'Beverages', icon: '🥤' },
    { id: '5', name: 'Alcohol', icon: '🍺' },
];

// Products
export const products: Product[] = [
    // Appetizers
    {
        id: '1',
        name: 'Caesar Salad',
        description: 'Crisp romaine lettuce with house-made Caesar dressing',
        price: 8.99,
        categoryId: '1',
        image: '🥗',
        available: true,
    },
    {
        id: '2',
        name: 'Bruschetta',
        description: 'Toasted bread with tomato, garlic, and basil',
        price: 7.99,
        categoryId: '1',
        image: '🍞',
        available: true,
    },
    {
        id: '3',
        name: 'Calamari Fritti',
        description: 'Crispy fried squid with marinara sauce',
        price: 9.99,
        categoryId: '1',
        image: '🦑',
        available: true,
    },
    {
        id: '4',
        name: 'Mozzarella Sticks',
        description: 'Golden fried cheese sticks',
        price: 6.99,
        categoryId: '1',
        image: '🧀',
        available: true,
    },

    // Main Course
    {
        id: '5',
        name: 'Grilled Salmon',
        description: 'Fresh salmon fillet with lemon butter sauce',
        price: 18.99,
        categoryId: '2',
        image: '🐟',
        available: true,
    },
    {
        id: '6',
        name: 'Ribeye Steak',
        description: 'Premium 12oz ribeye with garlic mashed potatoes',
        price: 24.99,
        categoryId: '2',
        image: '🥩',
        available: true,
    },
    {
        id: '7',
        name: 'Chicken Parmesan',
        description: 'Breaded chicken breast with marinara and mozzarella',
        price: 15.99,
        categoryId: '2',
        image: '🍗',
        available: true,
    },
    {
        id: '8',
        name: 'Pasta Carbonara',
        description: 'Creamy carbonara with pancetta and parmesan',
        price: 14.99,
        categoryId: '2',
        image: '🍝',
        available: true,
    },
    {
        id: '9',
        name: 'Vegetable Stir Fry',
        description: 'Mixed vegetables in savory soy sauce',
        price: 12.99,
        categoryId: '2',
        image: '🥘',
        available: true,
    },

    // Desserts
    {
        id: '10',
        name: 'Tiramisu',
        description: 'Classic Italian layered dessert',
        price: 7.99,
        categoryId: '3',
        image: '🍰',
        available: true,
    },
    {
        id: '11',
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center',
        price: 8.99,
        categoryId: '3',
        image: '🍫',
        available: true,
    },
    {
        id: '12',
        name: 'Cheesecake',
        description: 'New York style cheesecake with berry topping',
        price: 7.99,
        categoryId: '3',
        image: '🍪',
        available: true,
    },

    // Beverages
    {
        id: '13',
        name: 'Espresso',
        description: 'Single or double shot',
        price: 3.99,
        categoryId: '4',
        image: '☕',
        available: true,
    },
    {
        id: '14',
        name: 'Cappuccino',
        description: 'Espresso with steamed milk',
        price: 4.99,
        categoryId: '4',
        image: '☕',
        available: true,
    },
    {
        id: '15',
        name: 'Soft Drink',
        description: 'Cola, Sprite, or Fanta',
        price: 2.99,
        categoryId: '4',
        image: '🥤',
        available: true,
    },
    {
        id: '16',
        name: 'Fresh Orange Juice',
        description: 'Freshly squeezed',
        price: 4.99,
        categoryId: '4',
        image: '🧃',
        available: true,
    },

    // Alcohol
    {
        id: '17',
        name: 'Red Wine',
        description: 'Glass of house red wine',
        price: 7.99,
        categoryId: '5',
        image: '🍷',
        available: true,
    },
    {
        id: '18',
        name: 'White Wine',
        description: 'Glass of house white wine',
        price: 7.99,
        categoryId: '5',
        image: '🍷',
        available: true,
    },
    {
        id: '19',
        name: 'Beer',
        description: 'Draft or bottle',
        price: 5.99,
        categoryId: '5',
        image: '🍺',
        available: true,
    },
    {
        id: '20',
        name: 'Cocktail',
        description: 'House signature cocktail',
        price: 9.99,
        categoryId: '5',
        image: '🍹',
        available: true,
    },
];

// Rooms
export const rooms: Room[] = [
    {
        id: 'room-1',
        number: 1,
        capacity: 6,
        status: 'occupied',
        x: 0,
        y: 0,
    },
    {
        id: 'room-2',
        number: 2,
        capacity: 8,
        status: 'available',
        x: 200,
        y: 0,
    },
    {
        id: 'room-3',
        number: 3,
        capacity: 10,
        status: 'reserved',
        x: 400,
        y: 0,
    },
    {
        id: 'room-4',
        number: 4,
        capacity: 4,
        status: 'available',
        x: 600,
        y: 0,
    },
];

// Sample orders
// Use a fixed date to avoid hydration mismatches
const SAMPLE_ORDER_DATE = new Date('2026-06-01T12:30:00Z');

export const sampleOrders: Order[] = [
    {
        id: 'order-1',
        roomId: 'room-1',
        items: [
            {
                id: '1',
                productId: '5',
                productName: 'Grilled Salmon',
                quantity: 2,
                price: 18.99,
                notes: 'No lemon',
            },
            {
                id: '2',
                productId: '15',
                productName: 'Soft Drink',
                quantity: 2,
                price: 2.99,
                notes: '',
            },
        ],
        status: 'preparing',
        createdAt: SAMPLE_ORDER_DATE,
        totalAmount: 43.96,
    },
];
