import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Karaoke Guest Ordering',
  description: 'Choose the staff POS or the customer ordering app for karaoke rooms.',
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#04070f] text-white">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-8 px-6 text-center">
        <div className="space-y-4 rounded-[2rem] border border-cyan-500/20 bg-slate-950/90 p-10 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">
            Karaoke Room System
          </p>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            Welcome to the Karaoke POS experience
          </h1>
          <p className="max-w-2xl text-base text-gray-400 sm:text-lg">
            Select Staff POS to manage room orders, or use the Customer App to place an order from your karaoke room.
          </p>
        </div>

        <div className="grid w-full gap-5 sm:grid-cols-2">
          <Link href="/staff" className="group rounded-[2rem] border border-cyan-500/15 bg-slate-900/95 p-8 transition hover:border-cyan-400 hover:bg-slate-800">
            <p className="text-2xl font-semibold text-white">Staff POS</p>
            <p className="mt-3 text-sm text-gray-400">
              Full backend-style dashboard for staff and karaoke managers.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition group-hover:bg-cyan-400">
              Open Staff Dashboard →
            </div>
          </Link>

          <Link href="/customer" className="group rounded-[2rem] border border-fuchsia-500/15 bg-slate-900/95 p-8 transition hover:border-fuchsia-400 hover:bg-slate-800">
            <p className="text-2xl font-semibold text-white">Customer App</p>
            <p className="mt-3 text-sm text-gray-400">
              Mobile-first ordering experience for guests inside karaoke rooms.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-fuchsia-500 px-4 py-2 text-sm font-semibold text-slate-950 transition group-hover:bg-fuchsia-400">
              Open Customer Ordering →
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
