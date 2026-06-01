'use client';

import { CartItem } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

interface CartItemRowProps {
    item: CartItem;
    onQuantityChange: (itemId: string, quantity: number) => void;
    onRemove: (itemId: string) => void;
}

export function CartItemRow({
    item,
    onQuantityChange,
    onRemove,
}: CartItemRowProps) {
    return (
        <div className="flex items-center gap-4 p-3 bg-gray-800 rounded-lg">
            {/* Product Image */}
            <div className="w-12 h-12 bg-gray-700 rounded flex items-center justify-center text-2xl flex-shrink-0">
                {item.productImage}
            </div>

            {/* Product Details */}
            <div className="flex-1 min-w-0">
                <h4 className="font-medium text-white truncate">{item.productName}</h4>
                <p className="text-sm text-gray-400">${item.price.toFixed(2)}</p>
                {item.notes && (
                    <p className="text-xs text-gray-500 italic">Note: {item.notes}</p>
                )}
            </div>

            {/* Quantity Control */}
            <div className="flex items-center gap-2">
                <button
                    onClick={() =>
                        onQuantityChange(item.id, Math.max(1, item.quantity - 1))
                    }
                    className="w-6 h-6 flex items-center justify-center bg-gray-700 hover:bg-gray-600 rounded text-white"
                >
                    −
                </button>
                <span className="w-8 text-center font-medium text-white">
                    {item.quantity}
                </span>
                <button
                    onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                    className="w-6 h-6 flex items-center justify-center bg-gray-700 hover:bg-gray-600 rounded text-white"
                >
                    +
                </button>
            </div>

            {/* Item Total */}
            <div className="text-right min-w-20">
                <p className="font-bold text-green-400">
                    ${(item.price * item.quantity).toFixed(2)}
                </p>
            </div>

            {/* Remove Button */}
            <button
                onClick={() => onRemove(item.id)}
                className="text-red-400 hover:text-red-300 transition-colors px-2"
            >
                ✕
            </button>
        </div>
    );
}
