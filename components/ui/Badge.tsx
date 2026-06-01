'use client';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'success' | 'warning' | 'danger';
    children: React.ReactNode;
}

const variantClasses = {
    default: 'bg-gray-700 text-gray-100',
    success: 'bg-green-900 text-green-100',
    warning: 'bg-yellow-900 text-yellow-100',
    danger: 'bg-red-900 text-red-100',
};

export function Badge({
    variant = 'default',
    className = '',
    children,
    ...props
}: BadgeProps) {
    return (
        <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${variantClasses[variant]} ${className}`}
            {...props}
        >
            {children}
        </span>
    );
}
