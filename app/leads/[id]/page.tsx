'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Sidebar } from '../../../components/layout/sidebar';
import { Topbar } from '../../../components/layout/topbar';
import { Card } from '../../../components/ui/card';
import { Button } from '../../../components/ui/button';
import { ArrowLeft, FileText, Clock3, ShieldCheck } from 'lucide-react';

const leadDetails = {
  id: 'L-00121',
  name: 'Neha Kapoor',
  phone: '9876543210',
  email: 'neha.kapoor@example.com',
  city: 'Mumbai',
  state: 'Maharashtra',
  loanType: 'Personal Loan',
  loanAmount: '₹4,00,000',
  status: 'Interested',
  assignedTo: 'Rahul Sharma',
  lastContacted: '2 hours ago',
  nextFollowUp: 'Tomorrow 11:00 AM',
  priority: 'High'
};

export default function LeadDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [lead, setLead] = useState(leadDetails);

  useEffect(() => {
    if (params.id !== leadDetails.id) {
      setLead({ ...leadDetails, id: params.id });
    }
  }, [params.id]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-6 p-6 lg:p-8">
          <Topbar />
          <div className="space-y-6">
            <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/90 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-2">
                <Button variant="ghost" onClick={() => router.back()}>
                  <ArrowLeft className="h-4 w-4" /> Back to leads
                </Button>
                <h1 className="text-3xl font-semibold text-white">{lead.name}</h1>
                <p className="text-sm text-slate-400">Lead ID: {lead.id} • Status: {lead.status}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button variant="secondary">Update status</Button>
                <Button>Schedule follow-up</Button>
              </div>
            </div>
            <div className="grid gap-6 xl:grid-cols-[0.9fr_0.6fr]">
              <Card className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <DetailCell label="Phone" value={lead.phone} />
                  <DetailCell label="Email" value={lead.email} />
                  <DetailCell label="Location" value={`${lead.city}, ${lead.state}`} />
                  <DetailCell label="Loan Type" value={lead.loanType} />
                  <DetailCell label="Loan Amount" value={lead.loanAmount} />
                  <DetailCell label="Priority" value={lead.priority} />
                </div>
                <div className="grid gap-4 rounded-3xl border border-white/10 bg-slate-900/80 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">Next follow-up</p>
                      <p className="mt-2 text-lg font-semibold text-white">{lead.nextFollowUp}</p>
                    </div>
                    <div className="rounded-2xl bg-brand-500/10 px-3 py-2 text-sm text-brand-100">Reminder set</div>
                  </div>
                </div>
              </Card>
              <Card className="space-y-6">
                <div className="flex items-center gap-3 text-slate-200">
                  <FileText className="h-5 w-5 text-brand-300" />
                  <h2 className="text-lg font-semibold">Latest activity</h2>
                </div>
                <div className="space-y-4">
                  <ActivityItem icon={Clock3} title="Call attempted" description="Followed up with customer and shared document checklist." />
                  <ActivityItem icon={ShieldCheck} title="Priority increased" description="Lead marked as high priority after customer confirmed income details." />
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function DetailCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}

function ActivityItem({ icon: Icon, title, description }: { icon: any; title: string; description: string }) {
  return (
    <div className="flex gap-4 rounded-3xl border border-white/10 bg-slate-950/90 p-4">
      <Icon className="h-5 w-5 text-brand-300" />
      <div>
        <p className="font-semibold text-white">{title}</p>
        <p className="text-sm text-slate-400">{description}</p>
      </div>
    </div>
  );
}
