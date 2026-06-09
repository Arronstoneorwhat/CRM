'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, ClipboardList, BellRing, MessageCircle, Settings2, ShieldCheck, Activity, FileText } from 'lucide-react';
import { cn } from '../../lib/utils';

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Leads', href: '/leads', icon: ClipboardList },
  { label: 'Pipeline', href: '/dashboard', icon: Activity },
  { label: 'Documents', href: '/documents', icon: FileText },
  { label: 'Chat', href: '/chat', icon: MessageCircle },
  { label: 'Notifications', href: '/notifications', icon: BellRing },
  { label: 'Employees', href: '/admin', icon: Users },
  { label: 'Settings', href: '/settings', icon: Settings2 }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-72 flex-col gap-6 border-r border-white/10 bg-slate-950/90 px-4 py-6 text-slate-300 lg:flex">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Loan CRM</p>
        <p className="text-2xl font-semibold text-white">Internal Portal</p>
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={cn(
              'flex items-center gap-3 rounded-3xl px-4 py-3 transition hover:bg-white/5',
              active ? 'bg-brand-500/15 text-white' : 'text-slate-300'
            )}>
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-3xl border border-white/10 bg-slate-900/80 p-5 text-sm text-slate-300">
        <p className="text-slate-400">Secure access</p>
        <p className="mt-3 text-slate-100">Employees only. Role enforced. Supabase RLS protects data access.</p>
      </div>
    </aside>
  );
}
