'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell,
  Lock,
  Globe,
  Smartphone,
  LogOut,
  Save,
  ToggleRight,
  ToggleLeft,
  Zap,
  Shield,
  Trash2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { PageShell } from '../../components/layout/page-shell';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

interface Settings {
  theme: 'light' | 'dark' | 'auto';
  emailNotifications: boolean;
  smsNotifications: boolean;
  pushNotifications: boolean;
  language: string;
  twoFactorAuth: boolean;
  sessionTimeout: number;
  documentRetention: number;
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState<Settings>({
    theme: 'dark',
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    language: 'en',
    twoFactorAuth: false,
    sessionTimeout: 30,
    documentRetention: 90,
  });
  const [saved, setSaved] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSetting = (key: keyof Settings, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value,
    }));
    setSaved(false);
  };

  const handleSave = () => {
    setTimeout(() => {
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 500);
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'mobile', label: 'Mobile', icon: Smartphone },
  ];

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
    <PageShell title="Settings" subtitle="Manage your preferences and security">
      <div className="grid md:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-1"
        >
          <Card className="sticky top-24 space-y-1 p-0 overflow-hidden">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 transition-all ${
                    activeTab === tab.id
                      ? 'bg-brand-500 text-white'
                      : 'text-slate-400 hover:bg-slate-700/50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </Card>
        </motion.div>

        {/* Content Area */}
        <motion.div
          className="md:col-span-3 space-y-6"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* General Settings */}
          {activeTab === 'general' && (
            <motion.div variants={itemVariants} className="space-y-6">
              <Card>
                <div className="p-6 space-y-6">
                  <div>
                    <h2 className="text-xl font-bold mb-6">Appearance</h2>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-3">Theme</label>
                    <div className="flex gap-3">
                      {(['light', 'dark', 'auto'] as const).map((theme) => (
                        <button
                          key={theme}
                          onClick={() => handleSetting('theme', theme)}
                          className={`px-4 py-2 rounded-lg transition-all capitalize ${
                            settings.theme === theme
                              ? 'bg-brand-500 text-white'
                              : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                          }`}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-slate-700 pt-6">
                    <label className="block text-sm font-medium mb-3">Language</label>
                    <select
                      value={settings.language}
                      onChange={(e) => handleSetting('language', e.target.value)}
                      className="input"
                    >
                      <option value="en">English</option>
                      <option value="hi">हिन्दी (Hindi)</option>
                      <option value="es">Español (Spanish)</option>
                      <option value="fr">Français (French)</option>
                    </select>
                  </div>

                  <div className="border-t border-slate-700 pt-6">
                    <label className="block text-sm font-medium mb-3">
                      Document Retention Period (days)
                    </label>
                    <input
                      type="number"
                      value={settings.documentRetention}
                      onChange={(e) => handleSetting('documentRetention', Number(e.target.value))}
                      className="input"
                    />
                    <p className="text-xs text-slate-400 mt-2">
                      Documents older than this will be archived automatically
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <motion.div variants={itemVariants} className="space-y-6">
              <Card>
                <div className="p-6 space-y-6">
                  <div>
                    <h2 className="text-xl font-bold mb-6">Notification Preferences</h2>
                  </div>

                  {[
                    { key: 'emailNotifications' as const, label: 'Email Notifications', desc: 'Updates about documents and applications' },
                    { key: 'smsNotifications' as const, label: 'SMS Notifications', desc: 'Quick alerts on your phone' },
                    { key: 'pushNotifications' as const, label: 'Push Notifications', desc: 'In-app notifications' },
                  ].map((notif) => (
                    <div
                      key={notif.key}
                      className="flex items-center justify-between pb-4 border-b border-slate-700 last:border-b-0"
                    >
                      <div>
                        <p className="font-medium">{notif.label}</p>
                        <p className="text-sm text-slate-400">{notif.desc}</p>
                      </div>
                      <button
                        onClick={() => handleSetting(notif.key, !settings[notif.key])}
                        className="transition-transform"
                      >
                        {settings[notif.key] ? (
                          <ToggleRight className="w-6 h-6 text-success" />
                        ) : (
                          <ToggleLeft className="w-6 h-6 text-slate-500" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {/* Security Settings */}
          {activeTab === 'security' && (
            <motion.div variants={itemVariants} className="space-y-6">
              <Card>
                <div className="p-6 space-y-6">
                  <div>
                    <h2 className="text-xl font-bold mb-6">Security Settings</h2>
                  </div>

                  <div className="border-b border-slate-700 pb-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-medium">Two-Factor Authentication</p>
                        <p className="text-sm text-slate-400">Add an extra layer of security</p>
                      </div>
                      <button
                        onClick={() => handleSetting('twoFactorAuth', !settings.twoFactorAuth)}
                        className="transition-transform"
                      >
                        {settings.twoFactorAuth ? (
                          <ToggleRight className="w-6 h-6 text-success" />
                        ) : (
                          <ToggleLeft className="w-6 h-6 text-slate-500" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="border-b border-slate-700 pb-6">
                    <label className="block text-sm font-medium mb-3">
                      Session Timeout (minutes)
                    </label>
                    <input
                      type="number"
                      value={settings.sessionTimeout}
                      onChange={(e) => handleSetting('sessionTimeout', Number(e.target.value))}
                      className="input"
                    />
                    <p className="text-xs text-slate-400 mt-2">
                      Auto logout after inactivity
                    </p>
                  </div>

                  <div className="border-b border-slate-700 pb-6">
                    <h3 className="font-medium mb-4">Change Password</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium mb-2">Current Password</label>
                        <div className="relative flex items-center">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            className="input pr-10"
                            placeholder="••••••••"
                          />
                          <button
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 text-slate-400 hover:text-slate-200"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">New Password</label>
                        <input type="password" className="input" placeholder="••••••••" />
                      </div>
                      <button className="btn btn-secondary">Update Password</button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-4">Active Sessions</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between bg-slate-700/50 p-4 rounded-lg">
                        <div>
                          <p className="font-medium">Current Session</p>
                          <p className="text-sm text-slate-400">Chrome on Windows</p>
                        </div>
                        <span className="badge badge-success">Active</span>
                      </div>
                      <button className="text-danger text-sm hover:underline flex items-center gap-2">
                        <LogOut className="w-4 h-4" />
                        Logout All Other Sessions
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Mobile Settings */}
          {activeTab === 'mobile' && (
            <motion.div variants={itemVariants} className="space-y-6">
              <Card>
                <div className="p-6 space-y-6">
                  <div>
                    <h2 className="text-xl font-bold mb-6">Mobile Experience</h2>
                  </div>

                  <div className="bg-brand-500/10 border border-brand-500/30 rounded-lg p-4">
                    <p className="text-sm text-slate-300">
                      Download our mobile app to stay connected and manage documents on the go.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <button className="card-interactive text-center group">
                      <p className="font-medium mb-2 group-hover:text-brand-300">iOS App</p>
                      <p className="text-xs text-slate-400">Available on App Store</p>
                    </button>
                    <button className="card-interactive text-center group">
                      <p className="font-medium mb-2 group-hover:text-brand-300">Android App</p>
                      <p className="text-xs text-slate-400">Available on Google Play</p>
                    </button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Action Buttons */}
          <motion.div variants={itemVariants} className="flex gap-4">
            <Button onClick={handleSave} variant="primary" className="flex items-center gap-2">
              <Save className="w-4 h-4" />
              Save Changes
            </Button>
            {saved && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center text-success"
              >
                ✓ Saved successfully
              </motion.span>
            )}
          </motion.div>
        </motion.div>
      </div>
    </PageShell>
  );
}
