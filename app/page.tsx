import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-10 sm:px-10">
      <div className="mx-auto max-w-6xl rounded-[32px] border border-white/10 bg-slate-950/70 p-10 shadow-card backdrop-blur-xl">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.65 }}>
            <p className="inline-flex rounded-full bg-brand-500/10 px-4 py-1 text-sm font-medium uppercase tracking-[0.24em] text-brand-200">
              Loan Aggregator CRM
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Professional employee portal for sales teams, operations, and admin.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
              A secure internal CRM built for telecallers, loan officers, managers, and executives to track leads, documents, approvals, and employee performance on Supabase.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/login">Employee Login</Link>
              </Button>
              <Button variant="secondary" asChild>
                <Link href="/dashboard">View Dashboard</Link>
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.75 }} className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8 shadow-xl">
            <div className="space-y-5">
              <div className="rounded-3xl bg-slate-950/90 p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-slate-400">What you get</p>
                <ul className="mt-6 grid gap-4 text-sm text-slate-300 sm:grid-cols-2">
                  <li>Secure employee auth</li>
                  <li>Lead & loan pipeline management</li>
                  <li>Realtime notifications</li>
                  <li>Document upload workflow</li>
                  <li>Manager analytics & leaderboard</li>
                  <li>Modern mobile responsive UI</li>
                </ul>
              </div>
              <div className="grid gap-4 rounded-3xl bg-brand-500/10 p-6 text-slate-200">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-400">Assigned Leads</p>
                    <p className="text-3xl font-semibold">128</p>
                  </div>
                  <div className="rounded-2xl bg-slate-800/95 px-4 py-2 text-sm text-brand-100">Live tracking</div>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-3xl bg-slate-950/90 p-4 text-sm">Follow-ups due: 18</div>
                  <div className="rounded-3xl bg-slate-950/90 p-4 text-sm">Documents pending: 46</div>
                  <div className="rounded-3xl bg-slate-950/90 p-4 text-sm">Conversion rate: 24.8%</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
