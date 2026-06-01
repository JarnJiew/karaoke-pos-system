'use client';

import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { Product } from '@/lib/types';

interface ProductTileProps {
    product: Product;
    onAddToCart: (product: Product) => void;
}

export function ProductTile({ product, onAddToCart }: ProductTileProps) {
    return (
        <Card className="overflow-hidden p-0 shadow-xl shadow-slate-950/20">
            <CardBody className="p-0">
                <div className="relative overflow-hidden rounded-[2rem] bg-slate-950">
                    <div className="flex h-44 items-center justify-center bg-slate-900 text-6xl">
                        {product.image}
                    </div>
                    <div className="space-y-3 p-4">
                        <div>
                            <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                            <p className="mt-1 text-sm text-gray-400 line-clamp-2">
                                {product.description}
                            </p>
                        </div>
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <p className="text-sm text-gray-500">Price</p>
                                <p className="text-xl font-bold text-emerald-400">
                                    ${product.price.toFixed(2)}
                                </p>
                            </div>
                            <Button
                                size="md"
                                onClick={() => onAddToCart(product)}
                                disabled={!product.available}
                                className="rounded-full px-5 py-3"
                            >
                                {product.available ? 'Add' : 'Out of stock'}
                            </Button>
                        </div>
                    </div>
                </div>
            </CardBody>
        </Card>
    );
}
