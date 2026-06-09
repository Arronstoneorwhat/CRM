'use client';

import { motion } from 'framer-motion';
import { Sidebar } from '../../components/layout/sidebar';
import { Topbar } from '../../components/layout/topbar';
import { OverviewCards } from '../../components/dashboard/overview-cards';
import { PerformanceChart } from '../../components/dashboard/performance-chart';
import { Card } from '../../components/ui/card';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-6 p-6 lg:p-8">
          <Topbar />
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="space-y-6">
            <section className="space-y-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-brand-300">Welcome back</p>
                  <h1 className="text-4xl font-semibold text-white">John, your team is tracking strong today.</h1>
                </div>
                <div className="space-y-1 rounded-3xl border border-white/10 bg-slate-900/80 p-4 text-sm text-slate-300">
                  <p>Target: ₹45L</p>
                  <p>Achieved: ₹31.2L</p>
                  <p>Conversion rate: 24.8%</p>
                </div>
              </div>
            </section>
            <OverviewCards />
            <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
              <PerformanceChart />
              <Card className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-brand-300">Pipeline alerts</p>
                    <h2 className="text-2xl font-semibold text-white">Pending actions</h2>
                  </div>
                </div>
                <div className="space-y-4">
                  {[
                    { title: 'Follow-up due today', value: '12 leads', tone: 'urgent' },
                    { title: 'Documents pending', value: '46 applications', tone: 'warning' },
                    { title: 'Bank response overdue', value: '8 lenders', tone: 'critical' }
                  ].map((item) => (
                    <div key={item.title} className="rounded-3xl border border-white/10 bg-slate-950/90 p-5">
                      <p className="text-sm text-slate-400">{item.title}</p>
                      <p className="mt-2 text-xl font-semibold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}
