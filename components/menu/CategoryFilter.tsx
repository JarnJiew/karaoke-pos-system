'use client';

interface CategoryFilterProps {
    categories: Array<{ id: string; name: string; icon: string }>;
    activeCategory: string;
    onCategoryChange: (categoryId: string) => void;
}

export function CategoryFilter({
    categories,
    activeCategory,
    onCategoryChange,
}: CategoryFilterProps) {
    return (
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
            {categories.map((category) => (
                <button
                    key={category.id}
                    onClick={() => onCategoryChange(category.id)}
                    className={`
            px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors duration-200
            flex items-center gap-2
            ${activeCategory === category.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                        }
          `}
                >
                    <span>{category.icon}</span>
                    <span>{category.name}</span>
                </button>
            ))}
        </div>
    );
}
