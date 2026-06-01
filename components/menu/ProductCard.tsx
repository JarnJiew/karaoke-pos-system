'use client';

import { Product } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
    return (
        <Card className="hover:border-blue-500 transition-colors duration-200">
            <CardBody>
                {/* Product Image */}
                <div className="w-full h-32 bg-gray-700 rounded-lg flex items-center justify-center mb-4 text-5xl">
                    {product.image}
                </div>

                {/* Product Info */}
                <h3 className="font-bold text-white mb-1">{product.name}</h3>
                <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                    {product.description}
                </p>

                {/* Price and Action */}
                <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-green-400">
                        ${product.price.toFixed(2)}
                    </span>
                    <Button
                        size="sm"
                        onClick={() => onAddToCart(product)}
                        disabled={!product.available}
                    >
                        {product.available ? '🛒 Add' : 'Out of Stock'}
                    </Button>
                </div>
            </CardBody>
        </Card>
    );
}
