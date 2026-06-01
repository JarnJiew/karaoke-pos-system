import { Button } from '@/components/ui/Button';
import { Room } from '@/lib/types';

interface CustomerHeaderProps {
    room: Room;
    itemCount: number;
    totalAmount: number;
}

export function CustomerHeader({ room, itemCount, totalAmount }: CustomerHeaderProps) {
    return (
        <div className="rounded-[2rem] border border-cyan-500/20 bg-slate-900/90 p-5 shadow-xl shadow-cyan-500/10 backdrop-blur-xl sm:px-6 sm:py-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
                        Karaoke Room Service
                    </p>
                    <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                        {`Room ${room.number}`}
                    </h1>
                    <p className="mt-2 text-gray-400 sm:text-base">
                        Order your favorite drinks and snacks directly from your room.
                    </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-950/90 px-4 py-4">
                        <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                            Items
                        </p>
                        <p className="mt-2 text-2xl font-semibold text-white">
                            {itemCount}
                        </p>
                    </div>
                    <div className="rounded-3xl bg-slate-950/90 px-4 py-4">
                        <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                            Total
                        </p>
                        <p className="mt-2 text-2xl font-semibold text-emerald-400">
                            ${totalAmount.toFixed(2)}
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button className="flex-1" variant="success" size="lg">
                    ✨ Send order
                </Button>
                <Button className="flex-1" variant="secondary" size="lg">
                    📞 Room service menu
                </Button>
            </div>
        </div>
    );
}
