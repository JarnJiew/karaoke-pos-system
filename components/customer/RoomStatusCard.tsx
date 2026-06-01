import { Button } from '@/components/ui/Button';

interface RoomStatusCardProps {
    roomName: string;
    currentTimer: string;
    orderStatus: string;
    onCallStaff: () => void;
    onExtendTime: () => void;
}

export function RoomStatusCard({
    roomName,
    currentTimer,
    orderStatus,
    onCallStaff,
    onExtendTime,
}: RoomStatusCardProps) {
    return (
        <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-cyan-500/15 bg-slate-900/90 p-5 shadow-lg shadow-cyan-500/5">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
                    {roomName} timer
                </p>
                <p className="mt-4 text-5xl font-bold text-white">{currentTimer}</p>
                <p className="mt-3 text-sm text-gray-400">
                    Keep an eye on your karaoke time and order when you are ready.
                </p>
            </div>

            <div className="rounded-[2rem] border border-slate-700 bg-slate-900/90 p-5 shadow-lg shadow-slate-950/10">
                <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Order status</p>
                <p className="mt-4 text-3xl font-bold text-emerald-400">{orderStatus}</p>
                <p className="mt-3 text-sm text-gray-400">
                    Order updates and room service support are available here.
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <Button className="flex-1" variant="secondary" size="lg" onClick={onCallStaff}>
                        📞 Call staff
                    </Button>
                    <Button className="flex-1" variant="primary" size="lg" onClick={onExtendTime}>
                        ⏱️ Extend time
                    </Button>
                </div>
            </div>
        </div>
    );
}
