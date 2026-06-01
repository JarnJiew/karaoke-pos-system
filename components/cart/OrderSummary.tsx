'use client';

import { CartItem } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Card, CardBody, CardFooter, CardHeader } from '@/components/ui/Card';
import { CartItemRow } from './CartItemRow';

interface OrderSummaryProps {
    items: CartItem[];
    totalAmount: number;
    onQuantityChange: (itemId: string, quantity: number) => void;
    onRemoveItem: (itemId: string) => void;
    onCheckout: () => void;
    isLoading?: boolean;
}

export function OrderSummary({
    items,
    totalAmount,
    onQuantityChange,
    onRemoveItem,
    onCheckout,
    isLoading,
}: OrderSummaryProps) {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = totalAmount * 0.9; // Assuming 10% tax
    const tax = totalAmount * 0.1;

    return (
        <Card className="flex flex-col h-full">
            {/* Header */}
            <CardHeader>
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">Order Summary</h3>
                    <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {itemCount} items
                    </span>
                </div>
            </CardHeader>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                {items.length > 0 ? (
                    items.map((item) => (
                        <CartItemRow
                            key={item.id}
                            item={item}
                            onQuantityChange={onQuantityChange}
                            onRemove={onRemoveItem}
                        />
                    ))
                ) : (
                    <div className="flex items-center justify-center h-32 text-gray-400">
                        <p>No items in cart</p>
                    </div>
                )}
            </div>

            {/* Totals */}
            {items.length > 0 && (
                <>
                    <div className="border-t border-gray-700 px-4 py-4 space-y-2">
                        <div className="flex justify-between text-gray-300 text-sm">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-300 text-sm">
                            <span>Tax (10%)</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-white text-lg pt-2 border-t border-gray-700">
                            <span>Total</span>
                            <span className="text-green-400">${totalAmount.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* Actions */}
                    <CardFooter className="flex gap-2">
                        <Button variant="secondary" className="flex-1">
                            💾 Save
                        </Button>
                        <Button
                            variant="primary"
                            className="flex-1"
                            onClick={onCheckout}
                            isLoading={isLoading}
                        >
                            ✓ Checkout
                        </Button>
                    </CardFooter>
                </>
            )}
        </Card>
    );
}
