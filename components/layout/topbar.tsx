'use client';

import { useState } from 'react';
import { Bell, Search } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';
import { Avatar } from '../ui/avatar';

export function Topbar() {
  const [search, setSearch] = useState('');

  return (
    <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-slate-950/90 p-5 shadow-card sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex w-full items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search leads, employees, pipeline..."
            className="w-full bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-500"
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="ghost" className="gap-2 px-4 py-3">
          <Bell className="h-4 w-4" />
          Alerts
        </Button>
        <Avatar name="Employee" />
      </div>
    </div>
  );
}
