'use client';

import { Card } from '../../components/ui/card';
import { PageShell } from '../../components/layout/page-shell';

export default function IncentivesPage() {
  return (
    <PageShell title="Commission and rewards" subtitle="Incentives">
      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="space-y-3">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-300">Monthly target</p>
          <p className="text-3xl font-semibold text-white">₹10,00,000</p>
          <p className="text-sm text-slate-400">Target progress and incentive bridge for the operations team.</p>
        </Card>
        <Card className="space-y-3">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-300">Achieved</p>
          <p className="text-3xl font-semibold text-white">₹6,45,000</p>
          <p className="text-sm text-slate-400">Commission calculation is based on conversions, disbursements and approval performance.</p>
        </Card>
        <Card className="space-y-3">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-300">Pending payout</p>
          <p className="text-3xl font-semibold text-white">₹1,42,000</p>
          <p className="text-sm text-slate-400">Pending incentive reviews for the final payroll cycle.</p>
        </Card>
      </div>
    </PageShell>
  );
}
