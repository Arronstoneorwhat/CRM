'use client';

import { useEffect, useState } from 'react';
import { useSession, useSupabaseClient } from '@supabase/auth-helpers-react';
import { PageShell } from '../../components/layout/page-shell';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { uploadCustomerDocument } from '../../lib/document-service';

const categories = ['Aadhaar', 'PAN', 'Salary Slip', 'Bank Statement', 'GST', 'ITR', 'Passport Photo', 'Business Documents', 'Address Proof', 'Other'];

export default function DocumentsPage() {
  const session = useSession();
  const supabase = useSupabaseClient();
  const [employee, setEmployee] = useState<{ id: string; full_name: string } | null>(null);
  const [leadId, setLeadId] = useState('L-00000');
  const [category, setCategory] = useState('Aadhaar');
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadEmployee() {
      if (!session?.user?.id) return;
      const { data, error } = await supabase.from('employees').select('id,full_name').eq('auth_uid', session.user.id).single();
      if (!error && data) {
        setEmployee(data as { id: string; full_name: string });
      }
    }

    loadEmployee();
  }, [session, supabase]);

  const handleUpload = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setStatus('');

    if (!employee || !file || !session?.user?.id) {
      setError('Please select a file and make sure you are logged in.');
      return;
    }

    setLoading(true);

    try {
      await uploadCustomerDocument({
        leadId,
        employeeId: employee.id,
        employeeUid: session.user.id,
        employeeName: employee.full_name,
        category,
        file
      });
      setStatus('Document uploaded successfully.');
      setFile(null);
    } catch (uploadError) {
      setError((uploadError as Error).message || 'Upload failed.');
    }

    setLoading(false);
  };

  return (
    <PageShell title="Customer documents" subtitle="Documents">
      <div className="grid gap-6 xl:grid-cols-[0.68fr_0.32fr]">
        <Card className="space-y-6">
          <div>
            <p className="text-sm text-slate-400">Upload files securely</p>
            <h2 className="text-2xl font-semibold text-white">Document upload pipeline</h2>
          </div>
          <form className="space-y-5" onSubmit={handleUpload}>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Customer lead ID</label>
              <Input value={leadId} onChange={(event) => setLeadId(event.target.value)} placeholder="Enter lead ID" />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Document category</label>
              <select value={category} onChange={(event) => setCategory(event.target.value)} className="flex h-12 w-full rounded-2xl border border-slate-700 bg-slate-900/90 px-4 text-sm text-slate-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20">
                {categories.map((item) => (
                  <option key={item} value={item} className="bg-slate-950 text-slate-100">{item}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">Upload document</label>
              <input type="file" accept="application/pdf,image/*" onChange={(event) => setFile(event.target.files?.[0] ?? null)} className="block w-full text-sm text-slate-200 file:mr-4 file:rounded-full file:border-0 file:bg-brand-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white" />
            </div>
            {status && <p className="rounded-3xl bg-emerald-500/10 p-3 text-sm text-emerald-200">{status}</p>}
            {error && <p className="rounded-3xl bg-rose-500/10 p-3 text-sm text-rose-200">{error}</p>}
            <Button type="submit" disabled={loading || !file || !employee}>
              {loading ? 'Uploading...' : 'Upload document'}
            </Button>
          </form>
          <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 text-sm text-slate-300">
            <p>Document uploads use a separate Supabase storage account. Metadata is recorded in the main CRM database so the upload origin is tracked by employee ID, UID, and name.</p>
          </div>
        </Card>
        <Card className="space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-brand-300">Uploader info</p>
            <h2 className="mt-2 text-xl font-semibold text-white">{employee?.full_name ?? 'Loading employee...'}</h2>
          </div>
          <div className="space-y-3 text-sm text-slate-400">
            <p>Lead data and document metadata are stored in the CRM while the file itself is uploaded to a dedicated document storage Supabase account.</p>
            <p>That makes auditing stronger and keeps file storage isolated from core CRM data.</p>
          </div>
        </Card>
      </div>
    </PageShell>
  );
}
