'use client';

import { Card } from '../../components/ui/card';
import { PageShell } from '../../components/layout/page-shell';

const notifications = [
  { title: 'New lead assigned', description: 'Neha Kapoor has been assigned to you.', time: '5 min ago' },
  { title: 'Document upload', description: 'PAN uploaded for Amit Verma.', time: '18 min ago' },
  { title: 'Follow-up overdue', description: 'Reminder: follow-up required for Priya Sharma.', time: '1h ago' }
];

export default function NotificationsPage() {
  return (
    <PageShell title="Actionable alerts" subtitle="Notifications">
      <div className="space-y-4">
        {notifications.map((notification) => (
          <Card key={notification.title} className="rounded-3xl border-white/10 bg-slate-950/90 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-white">{notification.title}</p>
                <p className="mt-1 text-sm text-slate-400">{notification.description}</p>
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{notification.time}</span>
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
