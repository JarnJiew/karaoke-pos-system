'use client';

import { useState } from 'react';
import { Product, Category } from '@/lib/types';
import { CategoryFilter } from './CategoryFilter';
import { ProductCard } from './ProductCard';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';

interface MenuGridProps {
    products: Product[];
    categories: Category[];
    onAddToCart: (product: Product) => void;
}

export function MenuGrid({
    products,
    categories,
    onAddToCart,
}: MenuGridProps) {
    const [activeCategory, setActiveCategory] = useState(categories[0]?.id || '');

    const filteredProducts = products.filter(
        (p) => p.categoryId === activeCategory
    );

    return (
        <Card>
            <CardHeader>
                <h3 className="text-lg font-bold text-white">Menu</h3>
            </CardHeader>
            <CardBody>
                {/* Category Filter */}
                <CategoryFilter
                    categories={categories}
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                />

                {/* Product Grid */}
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={onAddToCart}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-400">
                        <p>No products in this category</p>
                    </div>
                )}
            </CardBody>
        </Card>
    );
}
