# 🍽️ Restaurant POS System

A modern, responsive Point of Sale (POS) system inspired by Odoo POS, Toast, and Square POS. Built with Next.js, TypeScript, and Tailwind CSS.

## 🎯 Features

### Core MVP
- ✅ **Sidebar Navigation** - Clean, organized navigation with active state tracking
- ✅ **Top Navigation Bar** - Date/time display, search functionality, and action buttons
- ✅ **Restaurant Floor Layout** - Visual table management with status indicators (available, occupied, reserved)
- ✅ **Table Statistics** - Real-time overview of table occupancy
- ✅ **Menu Categories** - Filterable product categories (Appetizers, Main Course, Desserts, Beverages, Alcohol)
- ✅ **Product Grid** - Interactive product cards with images, descriptions, prices, and Add buttons
- ✅ **Shopping Cart** - Full-featured order summary with:
  - Quantity controls (+ / -)
  - Automatic price calculations
  - Tax calculation
  - Item removal
  - Save and checkout buttons
- ✅ **Active Orders Panel** - Display and manage current orders with status tracking
- ✅ **Modern Dark UI** - Professional dark theme inspired by modern POS systems

### Architecture
- ✅ Modular component structure
- ✅ Reusable UI components
- ✅ Custom React hooks for state management
- ✅ Type-safe TypeScript implementation
- ✅ Mock data system for development
- ✅ Responsive grid layout

## 📁 Project Structure

```
foodordersystem/
├── app/
│   ├── globals.css           # Global Tailwind styles
│   ├── layout.tsx            # Root layout wrapper
│   └── page.tsx              # Main POS dashboard
├── components/
│   ├── layout/               # Layout components
│   │   ├── MainLayout.tsx    # Main layout wrapper
│   │   ├── Sidebar.tsx       # Navigation sidebar
│   │   └── TopNav.tsx        # Top navigation bar
│   ├── tables/               # Table management
│   │   ├── FloorLayout.tsx   # Restaurant floor view
│   │   └── TableCard.tsx     # Individual table card
│   ├── menu/                 # Menu system
│   │   ├── MenuGrid.tsx      # Product grid
│   │   ├── ProductCard.tsx   # Product card component
│   │   └── CategoryFilter.tsx# Category selector
│   ├── cart/                 # Shopping cart
│   │   ├── OrderSummary.tsx  # Order summary panel
│   │   └── CartItemRow.tsx   # Cart item row
│   ├── orders/               # Order management
│   │   └── OrderPanel.tsx    # Active orders panel
│   └── ui/                   # Reusable UI components
│       ├── Button.tsx        # Button component
│       ├── Card.tsx          # Card component
│       ├── Badge.tsx         # Badge component
│       └── Input.tsx         # Input component
├── hooks/                    # Custom React hooks
│   ├── useCart.ts           # Shopping cart state management
│   └── useOrders.ts         # Order state management
├── lib/
│   ├── types/
│   │   └── index.ts         # TypeScript type definitions
│   └── data/
│       └── mock.ts          # Mock data for development
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript configuration
├── next.config.ts           # Next.js configuration
└── tailwind.config.ts       # Tailwind CSS configuration
```

## 🎨 UI Components

### Layout Components
- **MainLayout** - Combines sidebar and top nav with main content area
- **Sidebar** - Navigation menu with active state and footer actions
- **TopNav** - Header with date, search, and quick actions

### Table Management
- **FloorLayout** - Grid view of restaurant tables with statistics
- **TableCard** - Individual table status card with status badges

### Menu System
- **MenuGrid** - Filterable product grid by category
- **ProductCard** - Product display with emoji image, description, price, and add button
- **CategoryFilter** - Category selector tabs with icons

### Shopping Cart
- **OrderSummary** - Complete order panel with items, totals, tax calculation
- **CartItemRow** - Line item with quantity controls and removal

### Orders
- **OrderPanel** - List of active orders with status and timeline

### Reusable UI
- **Button** - Variants: primary, secondary, danger, success
- **Card** - Card wrapper with header, body, footer sections
- **Badge** - Status badges with color variants
- **Input** - Styled input fields with labels and error states

## 🪝 Custom Hooks

### useCart
Manages shopping cart state:
```typescript
const {
  items,
  addItem,
  updateQuantity,
  removeItem,
  clearCart,
  totalAmount,
  itemCount
} = useCart();
```

### useOrders
Manages order state:
```typescript
const {
  orders,
  selectedOrder,
  selectedOrderId,
  addOrder,
  updateOrderStatus,
  removeOrder,
  setSelectedOrderId
} = useOrders();
```

## 🎯 Data Models

### Product
```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  image: string;
  available: boolean;
}
```

### Category
```typescript
interface Category {
  id: string;
  name: string;
  icon: string;
}
```

### Table
```typescript
interface Table {
  id: string;
  number: number;
  capacity: number;
  status: 'available' | 'occupied' | 'reserved';
  x: number;
  y: number;
}
```

### Order
```typescript
interface Order {
  id: string;
  tableId: string;
  items: OrderItem[];
  status: 'pending' | 'preparing' | 'ready' | 'completed';
  createdAt: Date;
  totalAmount: number;
}
```

### Cart
```typescript
interface CartItem extends OrderItem {
  productImage: string;
}
```

## 🎨 Design System

### Colors
- **Primary**: Blue-600 (#2563EB)
- **Success**: Green-600 (#16A34A)
- **Warning**: Yellow-600 (#CA8A04)
- **Danger**: Red-600 (#DC2626)
- **Background**: Gray-950 (#030712)
- **Surface**: Gray-900 (#111827) / Gray-800 (#1F2937)

### Typography
- **Font**: System font stack (-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto')
- **Text Colors**: White for primary, Gray-400 for secondary, Gray-300 for tertiary

### Spacing
- Uses Tailwind's default spacing scale
- Consistent padding and margins across components

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser
# Navigate to http://localhost:3000
```

### Build for Production
```bash
npm run build
npm run start
```

## 📝 Available Scripts

- `npm run dev` - Start development server (Turbopack)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🔌 Mock Data

The system includes comprehensive mock data:
- **20 Products** - Across 5 categories
- **12 Tables** - With various status states
- **1 Sample Order** - For demonstration

Data is located in `lib/data/mock.ts` and can be easily replaced with API calls.

## 📚 Next Steps for Backend Integration

1. **API Integration**
   - Replace mock data with API endpoints
   - Implement real-time order updates via WebSocket
   - Add authentication/authorization

2. **Payment Integration**
   - Add payment gateway (Stripe, Square, etc.)
   - Order finalization flow
   - Receipt generation

3. **Database**
   - Set up PostgreSQL or MongoDB
   - Create tables for products, orders, customers
   - Add inventory management

4. **Features to Add**
   - Order printing/receipt
   - Kitchen display system (KDS)
   - Delivery/pickup management
   - Customer management
   - Analytics and reporting
   - Multi-location support
   - Discount/promo codes
   - Table merging/splitting

## 🎯 Performance Optimizations

- ✅ Used React 19 with automatic batching
- ✅ Component code splitting via Next.js
- ✅ Tailwind CSS tree-shaking for minimal CSS
- ✅ Turbopack for fast development builds
- ✅ Type-safe with TypeScript

## 📱 Responsive Design

- Mobile-first approach
- Grid layout that adapts to screen size
- Sidebar collapses on smaller screens (configurable)
- Touch-friendly button sizes (minimum 44px)

## 🔐 Security Considerations

Future implementation should include:
- Input validation and sanitization
- CSRF protection
- Rate limiting on API endpoints
- Secure payment handling
- User authentication and authorization
- Audit logging

## 📄 License

This project is part of a restaurant management system demonstration.

---

**Built with** ❤️ using Next.js, TypeScript, and Tailwind CSS
