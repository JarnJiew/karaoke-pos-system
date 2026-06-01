'use client';

import { Room } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';

interface TableCardProps {
    table: Room;
    onSelect: (roomId: string) => void;
}

const statusColors = {
    available: 'success',
    occupied: 'warning',
    reserved: 'danger',
} as const;

export function TableCard({ table, onSelect }: TableCardProps) {
    const statusBadge = {
        available: { label: 'Available', variant: 'success' as const },
        occupied: { label: 'Occupied', variant: 'warning' as const },
        reserved: { label: 'Reserved', variant: 'danger' as const },
    };

    const status = statusBadge[table.status];

    return (
        <button
            onClick={() => onSelect(table.id)}
            className={`
        w-32 h-32 rounded-lg border-2 flex flex-col items-center justify-center
        transition-all duration-200 font-bold text-lg
        ${table.status === 'available'
                    ? 'bg-green-900/20 border-green-600 hover:bg-green-900/40 cursor-pointer'
                    : table.status === 'occupied'
                        ? 'bg-yellow-900/20 border-yellow-600 hover:bg-yellow-900/40'
                        : 'bg-red-900/20 border-red-600 hover:bg-red-900/40'
                }
      `}
        >
            <span className="text-3xl mb-2">🎤</span>
            <span className="text-white">Room {table.number}</span>
            <span className="text-xs text-gray-300 mt-1">Up to {table.capacity} people</span>
            <div className="mt-2">
                <Badge variant={status.variant}>{status.label}</Badge>
            </div>
        </button>
    );
}
