'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

const navItems = [
    { id: 'orders', label: 'Orders', icon: '📋', href: '#' },
    { id: 'tables', label: 'Floor', icon: '🪑', href: '#' },
    { id: 'menu', label: 'Menu', icon: '📱', href: '#' },
    { id: 'reports', label: 'Reports', icon: '📊', href: '#' },
    { id: 'settings', label: 'Settings', icon: '⚙️', href: '#' },
];

export function Sidebar() {
    const [activeItem, setActiveItem] = useState('orders');

    return (
        <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col h-screen">
            {/* Logo */}
            <div className="px-6 py-4 border-b border-gray-800">
                <h1 className="text-2xl font-bold text-white">🍽️ POS</h1>
                <p className="text-xs text-gray-400 mt-1">Restaurant Management</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6 space-y-2">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveItem(item.id)}
                        className={`
              w-full text-left px-4 py-3 rounded-lg transition-colors duration-200
              flex items-center gap-3 font-medium
              ${activeItem === item.id
                                ? 'bg-blue-600 text-white'
                                : 'text-gray-300 hover:bg-gray-800'
                            }
            `}
                    >
                        <span className="text-xl">{item.icon}</span>
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>

            {/* Footer */}
            <div className="px-4 py-4 border-t border-gray-800 space-y-3">
                <Button variant="secondary" size="sm" className="w-full">
                    👤 Account
                </Button>
                <Button variant="danger" size="sm" className="w-full">
                    🚪 Logout
                </Button>
            </div>
        </aside>
    );
}
