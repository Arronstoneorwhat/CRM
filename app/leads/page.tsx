'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Sidebar } from '../../components/layout/sidebar';
import { Topbar } from '../../components/layout/topbar';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { useReactTable, getCoreRowModel, createColumnHelper } from '@tanstack/react-table';
import { ArrowUpRight, Search } from 'lucide-react';

const leadData = [
  {
    id: 'L-00121',
    name: 'Neha Kapoor',
    phone: '9876543210',
    loanType: 'Personal Loan',
    amount: '₹4,00,000',
    status: 'Interested',
    assigned: 'Rahul',
    lastContact: '2h ago'
  },
  {
    id: 'L-00137',
    name: 'Amit Verma',
    phone: '9123456780',
    loanType: 'Home Loan',
    amount: '₹24,00,000',
    status: 'Documents Pending',
    assigned: 'Sanya',
    lastContact: 'Yesterday'
  }
];

const columnHelper = createColumnHelper<any>();

const columns = [
  columnHelper.accessor('id', {
    header: 'Lead ID',
    cell: (info) => <Link href={`/leads/${info.getValue()}`} className="font-semibold text-brand-200 hover:text-brand-100">{info.getValue()}</Link>
  }),
  columnHelper.accessor('name', { header: 'Customer' }),
  columnHelper.accessor('phone', { header: 'Phone' }),
  columnHelper.accessor('loanType', { header: 'Loan Type' }),
  columnHelper.accessor('amount', { header: 'Amount' }),
  columnHelper.accessor('status', { header: 'Status' }),
  columnHelper.accessor('assigned', { header: 'Assigned To' }),
  columnHelper.accessor('lastContact', { header: 'Last Contact' })
];

export default function LeadsPage() {
  const [query, setQuery] = useState('');
  const data = useMemo(
    () => leadData.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()) || item.id.toLowerCase().includes(query.toLowerCase())),
    [query]
  );
  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-6 p-6 lg:p-8">
          <Topbar />
          <div className="space-y-6">
            <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/90 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-brand-300">Lead management</p>
                <h1 className="text-3xl font-semibold text-white">Lead pipeline</h1>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <label className="relative block">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search by name, ID, source"
                    className="h-12 rounded-2xl border border-slate-700 bg-slate-900/90 px-12 text-sm text-slate-200 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20"
                  />
                </label>
                <Button variant="secondary">Bulk actions</Button>
              </div>
            </div>
            <Card>
              <div className="overflow-hidden rounded-3xl border border-white/10">
                <table className="min-w-full divide-y divide-slate-800 text-left text-sm">
                  <thead className="bg-slate-950/80 text-slate-400">
                    {table.getHeaderGroups().map((headerGroup) => (
                      <tr key={headerGroup.id}>
                        {headerGroup.headers.map((header) => (
                          <th key={header.id} className="px-6 py-4 font-normal">
                            {header.isPlaceholder ? null : header.renderHeader()}
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody className="divide-y divide-slate-800 bg-slate-900/90 text-slate-200">
                    {table.getRowModel().rows.map((row) => (
                      <tr key={row.id} className="transition hover:bg-white/5">
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id} className="px-6 py-5">
                            {cell.renderCell()}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
