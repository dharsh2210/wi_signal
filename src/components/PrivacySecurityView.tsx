import React from 'react';
import { useSignal } from '../context/SignalContext';
import {
  ShieldCheck,
  Lock,
  EyeOff,
  Users,
  FileCheck,
  CheckCircle2,
  FileCode,
  Key,
  Database,
  Terminal,
  Activity,
} from 'lucide-react';

export const PrivacySecurityView: React.FC = () => {
  const { auditLogs } = useSignal();

  const privacyCards = [
    {
      title: 'Identity Separation',
      desc: 'Reporter identity is completely separated from report content. No IP addresses, device identifiers, or user tracking cookies are stored with the report body.',
      icon: EyeOff,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200',
    },
    {
      title: 'Minimal Data Exposure',
      desc: 'Administrators and moderators only access generalized information necessary for investigation. Raw submissions are stripped of metadata.',
      icon: Lock,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
    {
      title: 'Role-Based Access Control (RBAC)',
      desc: 'Strict segregation of duties across Public Reporters, Triage Moderators, On-site Field Investigators, and Departmental Leadership.',
      icon: Users,
      color: 'text-blue-600 bg-blue-50 border-blue-200',
    },
    {
      title: 'Immutable Audit Logging',
      desc: 'All administrative state changes, status transitions, and verification events are recorded in an append-only audit trail for compliance and accountability.',
      icon: FileCheck,
      color: 'text-purple-600 bg-purple-50 border-purple-200',
    },
    {
      title: 'Human-in-the-Loop Verification',
      desc: 'AI-generated signals are never treated as confirmed facts automatically. Physical or operational verification by authorized personnel is mandatory before action is finalized.',
      icon: CheckCircle2,
      color: 'text-amber-600 bg-amber-50 border-amber-200',
    },
  ];

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
            Zero-Knowledge Architecture
          </span>
          <span className="text-xs text-slate-400">• Cryptographic Privacy Model</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Privacy by Design & Security Architecture
        </h1>
        <p className="text-sm text-slate-600 mt-1 max-w-3xl">
          WhisperWall: Signal enforces end-to-end anonymity guarantees while providing reliable organizational early warnings.
        </p>
      </div>

      {/* 5 Core Pillars as requested in prompt */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {privacyCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 border ${card.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{card.title}</h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{card.desc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center text-[11px] text-slate-400 font-mono">
                <span>Pillar #{idx + 1} • Compliance Verified</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Zero-Knowledge Ingestion Flow */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-4">
        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
          <Terminal className="w-4 h-4" />
          <span>Ingestion & Anonymization Pipeline Breakdown</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
          <div className="p-4 bg-slate-800/90 rounded-xl border border-slate-700">
            <span className="font-mono text-indigo-300 font-bold block mb-1">1. Strip Metadata</span>
            <p className="text-slate-400 leading-relaxed">
              Client requests pass through a sanitization proxy removing IP addresses, browser headers, and session cookies.
            </p>
          </div>
          <div className="p-4 bg-slate-800/90 rounded-xl border border-slate-700">
            <span className="font-mono text-indigo-300 font-bold block mb-1">2. Crypto Token</span>
            <p className="text-slate-400 leading-relaxed">
              A one-way cryptographic hash is generated locally for the user's reference receipt (e.g. WW-2026-04721).
            </p>
          </div>
          <div className="p-4 bg-slate-800/90 rounded-xl border border-slate-700">
            <span className="font-mono text-indigo-300 font-bold block mb-1">3. Semantic NLP</span>
            <p className="text-slate-400 leading-relaxed">
              Text embeddings extract semantic concepts without retaining raw author stylistic markers or identifiable traits.
            </p>
          </div>
          <div className="p-4 bg-slate-800/90 rounded-xl border border-slate-700">
            <span className="font-mono text-indigo-300 font-bold block mb-1">4. Human Gate</span>
            <p className="text-slate-400 leading-relaxed">
              Signals require physical inspection by verified safety officers before any operational conclusion is recorded.
            </p>
          </div>
        </div>
      </div>

      {/* Live Immutable Audit Log */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <Activity className="w-4 h-4 text-indigo-600" />
            <h3 className="text-base font-bold text-slate-900">Live Immutable Audit Trail</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">Append-Only Cryptographic Log</span>
        </div>

        <div className="space-y-3">
          {auditLogs.map((log) => (
            <div
              key={log.id}
              className="p-3.5 rounded-xl border border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-bold text-indigo-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {log.action}
                  </span>
                  {log.signalId && (
                    <span className="font-mono text-slate-500 font-semibold">{log.signalId}</span>
                  )}
                  <span className="text-slate-400">• {log.actorRole}</span>
                </div>
                <p className="text-slate-700 text-xs">{log.details}</p>
              </div>

              <div className="font-mono text-[11px] text-slate-400 shrink-0">
                {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
