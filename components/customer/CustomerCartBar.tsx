'use client';

import { CartItem } from '@/lib/types';
import { Button } from '@/components/ui/Button';

interface CustomerCartBarProps {
    items: CartItem[];
    totalAmount: number;
    itemCount: number;
    onCheckout: () => void;
    onQuantityChange: (itemId: string, quantity: number) => void;
    onRemoveItem: (itemId: string) => void;
}

export function CustomerCartBar({
    items,
    totalAmount,
    itemCount,
    onCheckout,
    onQuantityChange,
    onRemoveItem,
}: CustomerCartBarProps) {
    return (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-800 bg-slate-950/95 px-4 py-4 backdrop-blur-md sm:px-6">
            <div className="mx-auto flex max-w-6xl flex-col gap-4">
                <div className="flex items-center justify-between gap-4 rounded-3xl bg-slate-900/95 px-4 py-4 shadow-2xl shadow-slate-950/20 sm:px-6">
                    <div>
                        <p className="text-sm uppercase tracking-[0.25em] text-gray-500">
                            Cart summary
                        </p>
                        <p className="mt-2 text-xl font-semibold text-white">
                            {itemCount} item{itemCount === 1 ? '' : 's'} • ${totalAmount.toFixed(2)}
                        </p>
                    </div>
                    <Button className="whitespace-nowrap" size="lg" onClick={onCheckout}>
                        Send order
                    </Button>
                </div>

                {items.length > 0 ? (
                    <div className="grid gap-3 rounded-[2rem] bg-slate-900/95 p-4 shadow-2xl shadow-slate-950/15 sm:p-5">
                        {items.map((item) => (
                            <div key={item.id} className="flex flex-col gap-3 rounded-3xl border border-gray-700 bg-slate-950/90 p-4 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <p className="font-semibold text-white">{item.productName}</p>
                                    <p className="text-sm text-gray-400">${item.price.toFixed(2)} each</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button
                                        className="rounded-full border border-gray-700 bg-gray-800 px-3 py-2 text-white"
                                        onClick={() => onQuantityChange(item.id, item.quantity - 1)}
                                    >
                                        −
                                    </button>
                                    <span className="min-w-[2rem] text-center text-white">{item.quantity}</span>
                                    <button
                                        className="rounded-full border border-gray-700 bg-gray-800 px-3 py-2 text-white"
                                        onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                                    >
                                        +
                                    </button>
                                    <button
                                        className="rounded-full bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
                                        onClick={() => onRemoveItem(item.id)}
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-dashed border-gray-700 bg-slate-900/95 p-4 text-center text-gray-400">
                        Add a few menu items to start your order.
                    </div>
                )}
            </div>
        </div>
    );
}
