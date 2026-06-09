'use client';

import type { ReactNode } from 'react';
import { Sidebar } from './sidebar';
import { Topbar } from './topbar';

interface PageShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function PageShell({ title, subtitle, children }: PageShellProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-6 p-6 lg:p-8">
          <Topbar />
          <div className="space-y-6">
            <section className="rounded-3xl border border-white/10 bg-slate-950/90 p-6">
              <div className="space-y-2">
                <p className="text-sm uppercase tracking-[0.24em] text-brand-300">{subtitle}</p>
                <h1 className="text-3xl font-semibold text-white">{title}</h1>
              </div>
            </section>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
