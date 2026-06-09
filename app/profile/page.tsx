'use client';

import { Card } from '../../components/ui/card';
import { PageShell } from '../../components/layout/page-shell';
import { Button } from '../../components/ui/button';

export default function ProfilePage() {
  return (
    <PageShell title="Your profile" subtitle="Employee account">
      <div className="grid gap-6 xl:grid-cols-[0.7fr_0.3fr]">
        <Card className="space-y-6">
          <div>
            <p className="text-sm text-slate-400">Name</p>
            <p className="mt-2 text-xl font-semibold text-white">Priya Menon</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <DetailField label="Employee ID" value="EMP-0189" />
            <DetailField label="Role" value="Telecaller" />
            <DetailField label="Email" value="priya.menon@loancrm.co" />
            <DetailField label="Phone" value="98765 43210" />
          </div>
          <Button>Update profile</Button>
        </Card>
        <Card className="space-y-4">
          <p className="text-sm uppercase tracking-[0.24em] text-brand-300">Account security</p>
          <p className="text-sm text-slate-400">Manage password updates, active sessions, and enabled OTP / SSO integrations.</p>
          <Button variant="secondary">Change password</Button>
        </Card>
      </div>
    </PageShell>
  );
}

function DetailField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-base font-semibold text-white">{value}</p>
    </div>
  );
}
