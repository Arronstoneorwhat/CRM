'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, QrCode, Refresh2, Lock, Users, TrendingUp } from 'lucide-react';

interface ShareLink {
  id: string;
  token: string;
  createdAt: string;
  expiresAt: string;
  clicks: number;
  uploads: number;
  isActive: boolean;
}

export default function EmployeeShareLinksPage() {
  const [shareLinks, setShareLinks] = useState<ShareLink[]>([
    {
      id: '1',
      token: 'emp_abc123def456',
      createdAt: '2024-05-15',
      expiresAt: '2024-08-15',
      clicks: 45,
      uploads: 12,
      isActive: true,
    },
  ]);
  
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showNewLinkForm, setShowNewLinkForm] = useState(false);
  const [expirationDays, setExpirationDays] = useState(90);

  const generateNewLink = () => {
    const newLink: ShareLink = {
      id: Date.now().toString(),
      token: `emp_${Math.random().toString(36).substring(2, 15)}`,
      createdAt: new Date().toISOString().split('T')[0],
      expiresAt: new Date(Date.now() + expirationDays * 24 * 60 * 60 * 1000)
        .toISOString()
        .split('T')[0],
      clicks: 0,
      uploads: 0,
      isActive: true,
    };
    setShareLinks([newLink, ...shareLinks]);
    setShowNewLinkForm(false);
  };

  const copyToClipboard = (token: string, id: string) => {
    const link = `${window.location.origin}/share/${token}`;
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const revokeLink = (id: string) => {
    setShareLinks(shareLinks.map(link =>
      link.id === id ? { ...link, isActive: false } : link
    ));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="page-header mb-8"
        >
          <h1>Customer Share Links</h1>
          <p>Create and manage personalized links to share with customers</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid md:grid-cols-3 gap-4 mb-8"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {[
            { icon: Users, label: 'Total Clicks', value: shareLinks.reduce((sum, l) => sum + l.clicks, 0) },
            { icon: TrendingUp, label: 'Total Uploads', value: shareLinks.reduce((sum, l) => sum + l.uploads, 0) },
            { icon: Lock, label: 'Active Links', value: shareLinks.filter(l => l.isActive).length },
          ].map((stat, idx) => (
            <motion.div key={idx} variants={itemVariants} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold mt-2">{stat.value}</p>
                </div>
                <stat.icon className="w-10 h-10 text-brand-400/50" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-8"
        >
          {!showNewLinkForm ? (
            <button
              onClick={() => setShowNewLinkForm(true)}
              className="btn btn-primary"
            >
              Create New Link
            </button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="card space-y-4 mb-8"
            >
              <div>
                <label className="block text-sm font-medium mb-2">Link Expiration (days)</label>
                <div className="flex gap-4">
                  <input
                    type="number"
                    min="1"
                    max="365"
                    value={expirationDays}
                    onChange={(e) => setExpirationDays(Number(e.target.value))}
                    className="input flex-1"
                  />
                  <button
                    onClick={generateNewLink}
                    className="btn btn-primary"
                  >
                    Generate Link
                  </button>
                  <button
                    onClick={() => setShowNewLinkForm(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Links List */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-4"
        >
          {shareLinks.map((link) => (
            <motion.div
              key={link.id}
              variants={itemVariants}
              className={`card ${!link.isActive ? 'opacity-50 bg-slate-700/30' : ''}`}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Link Info */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <code className="bg-slate-700/50 px-3 py-1 rounded text-sm text-brand-300 font-mono">
                      {link.token}
                    </code>
                    {!link.isActive && (
                      <span className="badge badge-danger">Revoked</span>
                    )}
                    <span className="badge badge-primary">
                      {(new Date(link.expiresAt).getTime() - Date.now()) / (24 * 60 * 60 * 1000) > 0
                        ? `Expires in ${Math.ceil((new Date(link.expiresAt).getTime() - Date.now()) / (24 * 60 * 60 * 1000))} days`
                        : 'Expired'}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400">
                    Created: {new Date(link.createdAt).toLocaleDateString()}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6 md:gap-8">
                  <div className="text-center">
                    <p className="text-2xl font-bold">{link.clicks}</p>
                    <p className="text-xs text-slate-400">Clicks</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold">{link.uploads}</p>
                    <p className="text-xs text-slate-400">Uploads</p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => copyToClipboard(link.token, link.id)}
                      className={`btn btn-secondary p-2 transition-all ${
                        copiedId === link.id ? 'bg-success/20 text-success' : ''
                      }`}
                      title="Copy link"
                    >
                      {copiedId === link.id ? (
                        <span className="text-xs">Copied!</span>
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      className="btn btn-secondary p-2"
                      title="Generate QR code"
                    >
                      <QrCode className="w-4 h-4" />
                    </button>
                    {link.isActive && (
                      <button
                        onClick={() => revokeLink(link.id)}
                        className="btn btn-danger p-2"
                        title="Revoke link"
                      >
                        <Lock className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card mt-8 bg-brand-500/10 border-brand-500/30"
        >
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Lock className="w-5 h-5" />
            How It Works
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>✓ Each link is unique to you for tracking purposes</li>
            <li>✓ Customers upload documents through your personalized link</li>
            <li>✓ Documents are automatically attributed to your team</li>
            <li>✓ Track all activity with real-time analytics</li>
            <li>✓ Revoke links anytime to prevent new uploads</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
