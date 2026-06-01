'use client';

import { useState } from 'react';
import { Room } from '@/lib/types';
import { TableCard } from './TableCard';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';

interface FloorLayoutProps {
    tables: Room[];
    onTableSelect: (roomId: string) => void;
}

export function FloorLayout({ tables, onTableSelect }: FloorLayoutProps) {
    const [selectedRoom, setSelectedRoom] = useState<string | null>(null);

    const handleRoomSelect = (roomId: string) => {
        setSelectedRoom(roomId);
        onTableSelect(roomId);
    };

    const stats = {
        total: tables.length,
        occupied: tables.filter((t) => t.status === 'occupied').length,
        available: tables.filter((t) => t.status === 'available').length,
        reserved: tables.filter((t) => t.status === 'reserved').length,
    };

    return (
        <div className="space-y-6">
            {/* Statistics */}
            <div className="grid grid-cols-4 gap-4">
                <Card>
                    <CardBody>
                        <p className="text-gray-400 text-sm">Total Rooms</p>
                        <p className="text-3xl font-bold text-white mt-2">{stats.total}</p>
                    </CardBody>
                </Card>
                <Card>
                    <CardBody>
                        <p className="text-gray-400 text-sm">Occupied</p>
                        <p className="text-3xl font-bold text-yellow-400 mt-2">
                            {stats.occupied}
                        </p>
                    </CardBody>
                </Card>
                <Card>
                    <CardBody>
                        <p className="text-gray-400 text-sm">Available</p>
                        <p className="text-3xl font-bold text-green-400 mt-2">
                            {stats.available}
                        </p>
                    </CardBody>
                </Card>
                <Card>
                    <CardBody>
                        <p className="text-gray-400 text-sm">Reserved</p>
                        <p className="text-3xl font-bold text-red-400 mt-2">
                            {stats.reserved}
                        </p>
                    </CardBody>
                </Card>
            </div>

            {/* Floor Layout */}
            <Card>
                <CardHeader>
                    <h3 className="text-lg font-bold text-white">Karaoke Rooms</h3>
                </CardHeader>
                <CardBody>
                    <div className="grid grid-cols-4 gap-6">
                        {tables.map((table) => (
                            <TableCard
                                key={table.id}
                                table={table}
                                onSelect={handleRoomSelect}
                            />
                        ))}
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}
