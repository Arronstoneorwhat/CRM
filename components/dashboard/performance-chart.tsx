'use client';

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Card } from '../ui/card';

const chartData = [
  { name: 'Jan', apps: 18 },
  { name: 'Feb', apps: 24 },
  { name: 'Mar', apps: 32 },
  { name: 'Apr', apps: 28 },
  { name: 'May', apps: 36 },
  { name: 'Jun', apps: 42 }
];

export function PerformanceChart() {
  return (
    <Card className="h-full">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-300">Monthly Pipeline</h2>
          <p className="mt-2 text-2xl font-semibold text-white">Team performance</p>
        </div>
      </div>
      <div className="mt-6 h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.7} />
                <stop offset="95%" stopColor="#60a5fa" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(148,163,184,0.16)', color: '#fff' }} />
            <Area type="monotone" dataKey="apps" stroke="#60a5fa" fill="url(#colorApps)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
