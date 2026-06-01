'use client';

import { useEffect } from 'react';
import { supabase } from '@/lib/supabase/client';
import { useAppStore } from '@/lib/store/appStore';
import { Order } from '@/lib/types';

function normalizeOrderRow(row: any): Order {
    return {
        id: row.id,
        roomId: row.room_id,
        status: row.status,
        createdAt: new Date(row.created_at),
        totalAmount: Number(row.total_amount),
        items: Array.isArray(row.order_items)
            ? row.order_items.map((item: any) => ({
                id: item.id,
                productId: item.product_id,
                productName: item.product_name,
                quantity: item.quantity,
                price: Number(item.price),
                notes: item.notes || '',
            }))
            : [],
    };
}

export function useSupabaseSync() {
    const setRooms = useAppStore((state) => state.setRooms);
    const setOrders = useAppStore((state) => state.setOrders);
    const setLoading = useAppStore((state) => state.setLoading);

    useEffect(() => {
        let isMounted = true;

        const loadRooms = async () => {
            if (isMounted) {
                setLoading(true);
            }

            try {
                const { data, error } = await supabase
                    .from('rooms')
                    .select('*')
                    .order('number', { ascending: true });

                if (error) {
                    console.warn('Failed to fetch rooms:', error.message);
                    return;
                }

                if (isMounted && Array.isArray(data)) {
                    setRooms(data);
                }
            } catch (error) {
                console.warn(
                    'Failed to fetch rooms:',
                    error instanceof Error ? error.message : String(error)
                );
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        const loadOrders = async () => {
            if (isMounted) {
                setLoading(true);
            }

            try {
                const { data, error } = await supabase
                    .from('orders')
                    .select('*, order_items(*)')
                    .order('created_at', { ascending: false });

                if (error) {
                    console.warn('Failed to fetch orders:', error.message);
                    return;
                }

                if (isMounted && Array.isArray(data)) {
                    setOrders(data.map(normalizeOrderRow));
                }
            } catch (error) {
                console.warn(
                    'Failed to fetch orders:',
                    error instanceof Error ? error.message : String(error)
                );
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadRooms();
        loadOrders();

        const roomsChannel = supabase
            .channel('rooms-channel')
            .on(
                'postgres_changes',
                { event: '*', schema: 'public', table: 'rooms' },
                async () => {
                    await loadRooms();
                }
            )
            .subscribe();

        const ordersChannel = supabase
            .channel('orders-channel')
            .on(
                'postgres_changes',
                { event: '*', schema: 'public', table: 'orders' },
                async () => {
                    await loadOrders();
                }
            )
            .on(
                'postgres_changes',
                { event: '*', schema: 'public', table: 'order_items' },
                async () => {
                    await loadOrders();
                }
            )
            .subscribe();

        return () => {
            isMounted = false;
            void supabase.removeChannel(roomsChannel);
            void supabase.removeChannel(ordersChannel);
        };
    }, [setLoading, setOrders, setRooms]);
}
