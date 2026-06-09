'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Filter, Search, Eye, FileText, Upload, Trash2 } from 'lucide-react';
import { PageShell } from '../../components/layout/page-shell';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  entity: string;
  entityId: string;
  status: 'success' | 'warning' | 'error';
  details: string;
}

const mockLogs: AuditLog[] = [
  {
    id: '1',
    timestamp: '2024-05-30 14:32:21',
    user: 'Rajesh Kumar',
    action: 'Document Upload',
    entity: 'Lead #LD001',
    entityId: 'LD001',
    status: 'success',
    details: 'Uploaded Aadhaar Card (2.3 MB)',
  },
  {
    id: '2',
    timestamp: '2024-05-30 13:15:45',
    user: 'System',
    action: 'Auto Archive',
    entity: 'Document #DOC234',
    entityId: 'DOC234',
    status: 'success',
    details: 'Archived documents older than 90 days',
  },
  {
    id: '3',
    timestamp: '2024-05-30 12:08:10',
    user: 'Priya Singh',
    action: 'Document Verification',
    entity: 'Lead #LD001',
    entityId: 'LD001',
    status: 'success',
    details: 'Verified PAN Card document',
  },
  {
    id: '4',
    timestamp: '2024-05-30 11:45:33',
    user: 'Admin',
    action: 'Permission Change',
    entity: 'User #USR123',
    entityId: 'USR123',
    status: 'warning',
    details: 'Changed role from Telecaller to Loan Officer',
  },
  {
    id: '5',
    timestamp: '2024-05-30 10:22:15',
    user: 'Amit Patel',
    action: 'Document Download',
    entity: 'Lead #LD002',
    entityId: 'LD002',
    status: 'success',
    details: 'Downloaded salary slip',
  },
];

export default function AuditTrackingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'success' | 'warning' | 'error'>('all');
  const [filterAction, setFilterAction] = useState<string>('all');

  const filteredLogs = mockLogs.filter(log => {
    const matchesSearch =
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.entityId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || log.status === filterStatus;
    const matchesAction = filterAction === 'all' || log.action === filterAction;
    return matchesSearch && matchesStatus && matchesAction;
  });

  const actions = ['all', ...new Set(mockLogs.map(l => l.action))];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'badge-success';
      case 'warning':
        return 'badge-warning';
      case 'error':
        return 'badge-danger';
      default:
        return 'badge-primary';
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Document Upload':
        return Upload;
      case 'Document Download':
        return Download;
      case 'Document Verification':
        return FileText;
      case 'Permission Change':
        return Eye;
      case 'Auto Archive':
        return Trash2;
      default:
        return FileText;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <PageShell title="Audit Tracking" subtitle="Monitor all system activities and document operations">
      <div className="space-y-6">
        {/* Filters */}
        <Card>
          <div className="p-6 space-y-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by user, action, or lead ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input pl-10"
                />
              </div>
              <div className="flex gap-3">
                <select
                  value={filterAction}
                  onChange={(e) => setFilterAction(e.target.value)}
                  className="input"
                >
                  {actions.map(action => (
                    <option key={action} value={action}>
                      {action === 'all' ? 'All Actions' : action}
                    </option>
                  ))}
                </select>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="input"
                >
                  <option value="all">All Status</option>
                  <option value="success">Success</option>
                  <option value="warning">Warning</option>
                  <option value="error">Error</option>
                </select>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-sm text-slate-400">{filteredLogs.length} activities found</p>
              <Button variant="secondary" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Report
              </Button>
            </div>
          </div>
        </Card>

        {/* Logs Table */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700 bg-slate-800/50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Timestamp</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">User</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Action</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Entity</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-400 uppercase">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLogs.map((log, idx) => {
                    const ActionIcon = getActionIcon(log.action);
                    return (
                      <motion.tr
                        key={log.id}
                        variants={itemVariants}
                        className="border-b border-slate-700 hover:bg-slate-800/30 transition-colors"
                      >
                        <td className="px-6 py-4 text-sm text-slate-300">{log.timestamp}</td>
                        <td className="px-6 py-4 text-sm font-medium text-slate-100">{log.user}</td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-2">
                            <ActionIcon className="w-4 h-4 text-brand-400" />
                            {log.action}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-300">{log.entity}</td>
                        <td className="px-6 py-4">
                          <span className={`badge ${getStatusColor(log.status)} capitalize`}>
                            {log.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-400 max-w-xs truncate">
                          {log.details}
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          className="grid md:grid-cols-3 gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {[
            { label: 'Total Activities', value: mockLogs.length, color: 'brand' },
            { label: 'This Month', value: '124', color: 'success' },
            { label: 'Failed Operations', value: '2', color: 'danger' },
          ].map((stat, idx) => (
            <motion.div key={idx} variants={itemVariants}>
              <Card className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </PageShell>
  );
}
