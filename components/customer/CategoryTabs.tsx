import { Category } from '@/lib/types';

interface CategoryTabsProps {
    categories: Category[];
    activeCategory: string;
    onCategoryChange: (categoryId: string) => void;
}

export function CategoryTabs({
    categories,
    activeCategory,
    onCategoryChange,
}: CategoryTabsProps) {
    return (
        <div className="scrollbar-hidden flex gap-3 overflow-x-auto pb-1">
            {categories.map((category) => {
                const isActive = category.id === activeCategory;
                return (
                    <button
                        key={category.id}
                        className={`min-w-[10rem] rounded-full border px-4 py-3 text-left text-sm font-semibold transition-all duration-200 ${isActive
                                ? 'border-cyan-400 bg-cyan-500/15 text-cyan-100 shadow-lg shadow-cyan-500/10'
                                : 'border-gray-700 bg-gray-900 text-gray-300 hover:border-gray-500 hover:bg-gray-800'
                            }`}
                        onClick={() => onCategoryChange(category.id)}
                    >
                        <span className="block text-base">{category.icon}</span>
                        <span className="mt-1 block text-sm font-semibold">{category.name}</span>
                    </button>
                );
            })}
        </div>
    );
}
