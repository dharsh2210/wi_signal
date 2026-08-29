import React from 'react';
import { useSignal } from '../context/SignalContext';
import {
  LayoutDashboard,
  Radio,
  Share2,
  CheckCircle2,
  Clock,
  BarChart3,
  ShieldCheck,
  FileText,
  Settings,
  Sparkles,
  AlertTriangle,
  Flame,
  LogOut,
  UserCheck,
  Shield,
  Eye,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    signals,
    reports,
    currentAdmin,
    logoutAdmin,
    setActiveRole,
  } = useSignal();

  const activeSignalsCount = signals.filter(
    (s) => s.status !== 'Resolved' && s.status !== 'Dismissed'
  ).length;

  const requiresReviewCount = signals.filter(
    (s) => s.status === 'Requires Verification' || s.status === 'Under Review'
  ).length;

  const navItems = [
    {
      id: 'dashboard',
      label: 'Admin Dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'signals',
      label: 'Emerging Signals',
      icon: Radio,
      badge: activeSignalsCount,
      badgeColor: 'bg-indigo-100 text-indigo-700',
    },
    {
      id: 'cluster-viz',
      label: 'Cluster Visualizer',
      icon: Share2,
      badge: 'Interactive',
      badgeColor: 'bg-amber-100 text-amber-800 text-[10px]',
    },
    {
      id: 'verification',
      label: 'Human Verification',
      icon: CheckCircle2,
      badge: requiresReviewCount > 0 ? requiresReviewCount : null,
      badgeColor: 'bg-rose-100 text-rose-700 font-bold',
    },
    {
      id: 'resolution',
      label: 'Resolution Lifecycle',
      icon: Clock,
      badge: null,
    },
    {
      id: 'analytics',
      label: 'Intelligence Analytics',
      icon: BarChart3,
      badge: null,
    },
    {
      id: 'reports-archive',
      label: 'Anonymous Reports',
      icon: FileText,
      badge: reports.length,
      badgeColor: 'bg-slate-100 text-slate-700',
    },
    {
      id: 'privacy',
      label: 'Privacy & Security',
      icon: ShieldCheck,
      badge: null,
    },
    {
      id: 'settings',
      label: 'AI & Pipeline Settings',
      icon: Settings,
      badge: null,
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 min-h-[calc(100vh-4rem)]">
      {/* Sidebar Header / Org Status */}
      <div className="p-4 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
              Signal Engine Active
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
            v2.6
          </span>
        </div>
        <p className="text-[11px] text-slate-500 mt-1">
          NLP Semantic Ingestion & Clustering Stream
        </p>
      </div>

      {/* Nav items */}
      <div className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          Intelligence Modules
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-300' : 'text-slate-500'}`} />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge !== null && (
                <span
                  className={`px-1.5 py-0.5 rounded text-[11px] font-semibold ${
                    isActive ? 'bg-slate-800 text-indigo-300' : item.badgeColor
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Authenticated Admin Identity Card */}
      {currentAdmin && (
        <div className="p-3 m-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className={`w-7 h-7 rounded-lg ${currentAdmin.badgeColor} text-white flex items-center justify-center font-bold text-xs shadow-2xs`}>
                {currentAdmin.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-slate-900 truncate">{currentAdmin.name}</div>
                <div className="text-[10px] text-slate-500 truncate">{currentAdmin.department}</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] pt-1 border-t border-slate-200/60">
            <span className="font-semibold text-indigo-600 bg-indigo-50 px-1.5 py-0.2 rounded border border-indigo-200">
              {currentAdmin.clearanceLevel.split('-')[0]}
            </span>
            <span className="text-slate-400 font-mono">TLS 1.3 Verified</span>
          </div>

          <div className="flex items-center space-x-2 pt-1">
            <button
              onClick={() => {
                setActiveRole('reporter');
                setActiveTab('submit');
              }}
              className="flex-1 text-[11px] font-semibold text-slate-600 hover:text-slate-900 py-1.5 px-2 bg-white rounded-lg border border-slate-200 hover:bg-slate-50 flex items-center justify-center space-x-1 transition-colors"
              title="Switch to Public Reporter Portal"
            >
              <Eye className="w-3 h-3 text-slate-400" />
              <span>Public View</span>
            </button>

            <button
              onClick={logoutAdmin}
              className="text-[11px] font-semibold text-rose-600 hover:text-rose-700 py-1.5 px-2 bg-rose-50 hover:bg-rose-100 rounded-lg border border-rose-200 flex items-center justify-center space-x-1 transition-colors"
              title="Lock Admin Session"
            >
              <LogOut className="w-3 h-3" />
              <span>Lock</span>
            </button>
          </div>
        </div>
      )}

      {/* Core Concept Reminder Box */}
      <div className="px-4 pb-4">
        <div className="p-2.5 bg-indigo-50/50 rounded-xl border border-indigo-100 flex items-start space-x-2">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
          <p className="text-[10px] text-indigo-900 leading-tight">
            AI correlates signals. <strong>Humans verify reality</strong>.
          </p>
        </div>
      </div>
    </aside>
  );
};
