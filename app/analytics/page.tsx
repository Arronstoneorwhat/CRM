'use client';

import { Card } from '../../components/ui/card';
import { PageShell } from '../../components/layout/page-shell';

export default function AnalyticsPage() {
  return (
    <PageShell title="Lead source analytics" subtitle="Analytics">
      <div className="grid gap-6 xl:grid-cols-3">
        {[
          { metric: 'Website', value: '312 leads', trend: '38% conversion' },
          { metric: 'Chatbot', value: '128 leads', trend: '22% conversion' },
          { metric: 'Bank Referral', value: '84 leads', trend: '45% conversion' }
        ].map((item) => (
          <Card key={item.metric} className="space-y-3">
            <p className="text-sm uppercase tracking-[0.24em] text-brand-300">{item.metric}</p>
            <p className="text-3xl font-semibold text-white">{item.value}</p>
            <p className="text-sm text-slate-400">{item.trend}</p>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
