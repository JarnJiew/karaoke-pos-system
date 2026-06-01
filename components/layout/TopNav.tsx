'use client';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function TopNav() {
    return (
        <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
            <div className="flex items-center justify-between">
                {/* Left section - Title */}
                <div>
                    <h2 className="text-xl font-bold text-white">Orders</h2>
                    <p className="text-sm text-gray-400">Mon, Jun 1, 2026</p>
                </div>

                {/* Center section - Search */}
                <div className="flex-1 max-w-md mx-8">
                    <Input
                        type="search"
                        placeholder="Search orders, rooms..."
                        className="text-sm"
                    />
                </div>

                {/* Right section - Actions */}
                <div className="flex items-center gap-3">
                    <Button variant="secondary" size="sm">
                        🔔 Notifications
                    </Button>
                    <Button variant="primary" size="sm">
                        ➕ New Order
                    </Button>
                    <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        A
                    </div>
                </div>
            </div>
        </header>
    );
}
