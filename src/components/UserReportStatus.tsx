import React, { useState } from 'react';
import { useSignal } from '../context/SignalContext';
import {
  Search,
  CheckCircle2,
  Clock,
  Radio,
  ShieldCheck,
  Lock,
  ArrowRight,
  AlertCircle,
  FileText,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import { ReportStatus } from '../types';

export const UserReportStatus: React.FC = () => {
  const { reports, signals, selectedReportRef, setSelectedReportRef, setActiveTab } = useSignal();
  const [searchInput, setSearchInput] = useState(selectedReportRef || 'WW-2026-04721');
  const [searchedId, setSearchedId] = useState(selectedReportRef || 'WW-2026-04721');

  const report = reports.find(
    (r) => r.id.toLowerCase() === searchedId.trim().toLowerCase()
  );

  const matchedSignal = report?.signalId
    ? signals.find((s) => s.id === report.signalId)
    : null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    setSearchedId(searchInput.trim().toUpperCase());
    setSelectedReportRef(searchInput.trim().toUpperCase());
  };

  // 5 Status Steps: Submitted → Analyzed → Signal Detected → Under Verification → Resolved
  const stages: { label: ReportStatus; desc: string }[] = [
    { label: 'Submitted', desc: 'Secure zero-knowledge ingestion complete.' },
    { label: 'Analyzed', desc: 'NLP semantic indexing & noise screening passed.' },
    { label: 'Signal Detected', desc: 'Correlated with an emerging pattern cluster.' },
    { label: 'Under Verification', desc: 'Authorized human personnel investigating physical site.' },
    { label: 'Resolved', desc: 'Verified remediation completed by organization.' },
  ];

  const getStepIndex = (status: ReportStatus): number => {
    switch (status) {
      case 'Submitted':
        return 0;
      case 'Analyzed':
        return 1;
      case 'Signal Detected':
        return 2;
      case 'Under Verification':
        return 3;
      case 'Resolved':
        return 4;
      case 'Dismissed':
        return 2;
      default:
        return 1;
    }
  };

  const currentStepIdx = report ? getStepIndex(report.status) : 0;

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold mb-3">
          <Lock className="w-3.5 h-3.5 text-indigo-600" />
          <span>Zero-Knowledge Tracker</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">Check Report Status</h1>
        <p className="text-slate-600 text-sm max-w-lg mx-auto mt-1">
          Look up your anonymous submission using your cryptographic Reference ID. Your identity remains 100% private.
        </p>
      </div>

      {/* Search Input Box */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm flex items-center max-w-xl mx-auto focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500">
          <Search className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Enter Reference ID (e.g. WW-2026-04721)"
            className="w-full px-3 py-2 text-sm font-mono text-slate-900 bg-transparent focus:outline-hidden placeholder:text-slate-400 uppercase"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-all shrink-0"
          >
            Track Status
          </button>
        </div>

        {/* Quick sample chips */}
        <div className="flex items-center justify-center space-x-2 mt-3 text-xs text-slate-500">
          <span>Try sample IDs:</span>
          {['WW-2026-04721', 'WW-2026-03991', 'WW-2026-02800'].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setSearchInput(id);
                setSearchedId(id);
                setSelectedReportRef(id);
              }}
              className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 border border-slate-200 text-slate-700 transition-colors"
            >
              {id}
            </button>
          ))}
        </div>
      </form>

      {/* Report Result Container */}
      {report ? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {/* Top meta strip */}
          <div className="p-6 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
                Verified Cryptographic Receipt
              </div>
              <div className="flex items-center space-x-3 mt-1">
                <span className="font-mono text-xl font-bold text-slate-900">{report.id}</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-indigo-100 text-indigo-800">
                  {report.category}
                </span>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-slate-200 text-slate-700">
                  {report.location}
                </span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[11px] text-slate-400">Timestamp Ingested</div>
              <div className="text-xs font-semibold text-slate-700">
                {new Date(report.timestamp).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
            </div>
          </div>

          {/* Progress / Timeline component as requested in prompt */}
          <div className="p-6 sm:p-8">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
              Current Lifecycle Stage
            </h3>

            <div className="relative">
              {/* Desktop Stepper */}
              <div className="hidden md:grid grid-cols-5 gap-2 relative z-10">
                {stages.map((stage, idx) => {
                  const isCompleted = idx < currentStepIdx;
                  const isCurrent = idx === currentStepIdx;
                  return (
                    <div key={idx} className="flex flex-col items-center text-center">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                          isCompleted
                            ? 'bg-emerald-600 text-white ring-4 ring-emerald-50'
                            : isCurrent
                            ? 'bg-indigo-600 text-white ring-4 ring-indigo-100 animate-pulse'
                            : 'bg-slate-100 text-slate-400 border border-slate-200'
                        }`}
                      >
                        {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                      </div>

                      <h4
                        className={`text-xs font-bold mt-2.5 ${
                          isCurrent ? 'text-indigo-700 font-extrabold' : isCompleted ? 'text-slate-900' : 'text-slate-400'
                        }`}
                      >
                        {stage.label}
                      </h4>
                      <p className="text-[10px] text-slate-500 mt-1 leading-snug">{stage.desc}</p>
                    </div>
                  );
                })}
              </div>

              {/* Progress Line */}
              <div className="hidden md:block absolute top-4.5 left-10 right-10 h-0.5 bg-slate-200 -z-0">
                <div
                  className="h-full bg-indigo-600 transition-all duration-500"
                  style={{ width: `${(currentStepIdx / (stages.length - 1)) * 100}%` }}
                ></div>
              </div>

              {/* Mobile Stepper */}
              <div className="md:hidden space-y-4">
                {stages.map((stage, idx) => {
                  const isCompleted = idx < currentStepIdx;
                  const isCurrent = idx === currentStepIdx;
                  return (
                    <div
                      key={idx}
                      className={`flex items-start space-x-3 p-3 rounded-xl border ${
                        isCurrent
                          ? 'bg-indigo-50 border-indigo-200'
                          : isCompleted
                          ? 'bg-slate-50 border-slate-200'
                          : 'border-transparent opacity-60'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                          isCompleted
                            ? 'bg-emerald-600 text-white'
                            : isCurrent
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{stage.label}</h4>
                        <p className="text-[11px] text-slate-600 mt-0.5">{stage.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Current Stage Detailed Box */}
            <div className="mt-8 p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <Radio className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Active Status: <span className="text-indigo-600">{report.status}</span>
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {report.status === 'Signal Detected' &&
                        'Your report has been semantically grouped with matching observations into an active emerging signal. It is queued for human field investigation.'}
                      {report.status === 'Under Verification' &&
                        'An authorized safety/facilities officer has initiated physical on-site checks. Individual reporter identities remain concealed.'}
                      {report.status === 'Resolved' &&
                        'The issue underlying this signal cluster has been remediated and verified by authorized personnel.'}
                      {report.status === 'Analyzed' &&
                        'Your report has passed noise filtration and is monitored for emerging patterns.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Strict Privacy Shield reminder (Never reveal admin names or private investigation notes) */}
              <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center space-x-1">
                  <Lock className="w-3 h-3 text-slate-400" />
                  <span>Privacy Sandbox: Internal investigator identities & personal data shielded</span>
                </span>
                <span className="font-mono text-[10px] text-slate-400">Hash: {report.anonymityHash.slice(0, 16)}...</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center max-w-md mx-auto">
          <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900">Reference ID Not Found</h3>
          <p className="text-xs text-slate-600 mt-1">
            We couldn't locate reference ID <code className="font-mono font-bold text-indigo-600">{searchedId}</code>.
            Please double-check the tracking code.
          </p>
        </div>
      )}
    </div>
  );
};
