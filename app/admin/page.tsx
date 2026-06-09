'use client';

import { Card } from '../../components/ui/card';
import { PageShell } from '../../components/layout/page-shell';
import { Button } from '../../components/ui/button';

export default function AdminPage() {
  return (
    <PageShell title="Employee & lead administration" subtitle="Admin panel">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-300">User management</p>
              <h2 className="mt-2 text-xl font-semibold text-white">Role-based access control</h2>
            </div>
            <Button variant="secondary">Add employee</Button>
          </div>
          <p className="text-sm text-slate-400">Manage users, role assignments, and access policies for Super Admin, Admin, Manager, Telecaller, Loan Officer, Verification, and Accounts teams.</p>
        </Card>
        <Card className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-brand-300">Lead distribution</p>
              <h2 className="mt-2 text-xl font-semibold text-white">Smart assignment rules</h2>
            </div>
            <Button variant="secondary">Configure rules</Button>
          </div>
          <p className="text-sm text-slate-400">Configure auto assignment, round robin distribution, and team-level lead pooling to keep leads moving efficiently.</p>
        </Card>
      </div>
    </PageShell>
  );
}
