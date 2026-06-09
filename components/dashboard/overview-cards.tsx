'use client';

import { Card } from '../ui/card';

const items = [
  { label: 'Assigned Leads', value: '132' },
  { label: 'New Leads', value: '24' },
  { label: "Today's Calls", value: '38' },
  { label: 'Follow-Ups Pending', value: '18' }
];

export function OverviewCards() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {items.map((item) => (
        <Card key={item.label} className="space-y-2">
          <p className="text-sm text-slate-400">{item.label}</p>
          <p className="text-3xl font-semibold text-white">{item.value}</p>
        </Card>
      ))}
    </div>
  );
}
