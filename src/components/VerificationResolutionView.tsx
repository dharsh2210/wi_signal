import React, { useState } from 'react';
import { useSignal } from '../context/SignalContext';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileCheck,
  ShieldCheck,
  Building,
  UserCheck,
  ArrowRight,
  Filter,
  Plus,
  Send,
  XCircle,
  Copy,
  Check,
  MessageSquare,
} from 'lucide-react';
import { EmergingSignal, SignalStatus } from '../types';

export const VerificationResolutionView: React.FC = () => {
  const {
    signals,
    selectedSignalId,
    setSelectedSignalId,
    verifySignal,
    updateSignalStatus,
    resolveSignal,
    dismissSignal,
    viewSignalDetails,
    viewClusterViz,
  } = useSignal();

  const [activeSubTab, setActiveSubTab] = useState<'verification' | 'resolution'>('verification');
  const [activeSignalId, setActiveSignalId] = useState<string>(selectedSignalId || 'SIG-047');

  // Verify Form State
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verifyNotes, setVerifyNotes] = useState('');
  const [evidenceSource, setEvidenceSource] = useState('On-site physical inspection & chemical spectrometer test');
  const [actionTaken, setActionTaken] = useState('Emergency plumbing contractor dispatched');
  const [responsibleDept, setResponsibleDept] = useState('Campus Facilities & Environmental Health');
  const [expDate, setExpDate] = useState('31 Aug 2026');

  // Resolve Form State
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [resolutionNotes, setResolutionNotes] = useState('');
  const [resolveDept, setResolveDept] = useState('');

  // Dismiss Modal State
  const [showDismissModal, setShowDismissModal] = useState(false);
  const [dismissReason, setDismissReason] = useState('');

  const currentSignal = signals.find((s) => s.id === activeSignalId) || signals[0];

  const verificationQueue = signals.filter(
    (s) => s.status === 'Requires Verification' || s.status === 'Under Review'
  );

  const resolutionLifecycle = signals.filter(
    (s) =>
      s.status === 'Investigation Initiated' ||
      s.status === 'Verified' ||
      s.status === 'Action Taken' ||
      s.status === 'Resolved'
  );

  const stages: SignalStatus[] = [
    'Requires Verification',
    'Under Review',
    'Investigation Initiated',
    'Verified',
    'Action Taken',
    'Resolved',
  ];

  const getStageIndex = (st: SignalStatus): number => {
    switch (st) {
      case 'Requires Verification':
        return 0;
      case 'Under Review':
        return 1;
      case 'Investigation Initiated':
        return 2;
      case 'Verified':
        return 3;
      case 'Action Taken':
        return 4;
      case 'Resolved':
        return 5;
      default:
        return 0;
    }
  };

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifySignal(currentSignal.id, {
      verificationNotes: verifyNotes || 'Physical on-site inspection confirmed the issue.',
      evidenceSource,
      actionTaken,
      responsibleDepartment: responsibleDept,
      expectedResolutionDate: expDate,
    });
    setShowVerifyModal(false);
  };

  const handleResolveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    resolveSignal(
      currentSignal.id,
      resolutionNotes || 'Remediation completed and verified.',
      resolveDept || currentSignal.verification.responsibleDepartment
    );
    setShowResolveModal(false);
  };

  const handleDismissSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dismissSignal(currentSignal.id, dismissReason || 'Deemed non-actionable or false alarm upon initial review.');
    setShowDismissModal(false);
  };

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header & Sub-tab navigation */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
              Human-in-the-Loop Governance
            </span>
            <span className="text-xs text-slate-400">• Operational Verification & Remediation</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Verification & Resolution Tracking
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            AI detects signals; authorized human personnel verify reality and execute organizational remediation.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setActiveSubTab('verification')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === 'verification'
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
            <span>Verification Queue ({verificationQueue.length})</span>
          </button>
          <button
            onClick={() => setActiveSubTab('resolution')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeSubTab === 'resolution'
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Resolution Lifecycle ({resolutionLifecycle.length})</span>
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: HUMAN VERIFICATION QUEUE */}
      {activeSubTab === 'verification' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Queue List */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Signals Awaiting Review ({verificationQueue.length})
            </h3>
            {verificationQueue.length > 0 ? (
              verificationQueue.map((sig) => (
                <div
                  key={sig.id}
                  onClick={() => setActiveSignalId(sig.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    activeSignalId === sig.id
                      ? 'bg-white border-indigo-500 shadow-xs ring-2 ring-indigo-100'
                      : 'bg-white/80 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200/60">
                      {sig.id}
                    </span>
                    <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded text-[10px] uppercase">
                      {sig.status}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{sig.title}</h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">{sig.summary}</p>
                  <div className="flex items-center justify-between text-xs mt-3 pt-2 border-t border-slate-100">
                    <span className="text-slate-400">{sig.metrics.relatedReportsCount} reports</span>
                    <span className="font-bold text-indigo-600">{sig.metrics.evidenceStrength}% Evidence</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white p-6 rounded-xl border border-slate-200 text-center text-xs text-slate-500">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 mx-auto mb-2" />
                <span>All pending signals have been verified or reviewed!</span>
              </div>
            )}
          </div>

          {/* Right 2 Columns: Selected Signal Verification Action Panel */}
          <div className="lg:col-span-2 space-y-6">
            {currentSignal ? (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 sm:p-8 space-y-6">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-200">
                        {currentSignal.id}
                      </span>
                      <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                        {currentSignal.category}
                      </span>
                      <span className="text-xs text-slate-400">• {currentSignal.location}</span>
                    </div>
                    <h2 className="text-xl font-extrabold text-slate-900 mt-2">{currentSignal.title}</h2>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                      Correlation Strength
                    </span>
                    <span className="text-xl font-extrabold text-indigo-600">
                      {currentSignal.metrics.evidenceStrength}%
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                  <span className="font-bold text-slate-900 block mb-1">Synthesized Incident Summary:</span>
                  {currentSignal.summary}
                </div>

                {/* Supporting Cluster Excerpts */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Supporting Anonymous Excerpts ({currentSignal.sampleReports.length})
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {currentSignal.sampleReports.map((rep) => (
                      <div
                        key={rep.id}
                        className="p-3 bg-slate-50/70 rounded-lg border border-slate-200/60 text-xs text-slate-700 flex items-start justify-between gap-3"
                      >
                        <div>
                          <span className="font-bold text-slate-900 block">{rep.label} ({rep.reportRef})</span>
                          <p className="italic text-slate-600 mt-0.5">"{rep.excerpt}"</p>
                        </div>
                        <span className="font-mono font-bold text-indigo-600 shrink-0">
                          {Math.round(rep.similarity * 100)}% Match
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Four Primary Action Buttons mandated in prompt Section 8 */}
                <div className="pt-4 border-t border-slate-100">
                  <h4 className="text-xs font-bold text-slate-900 mb-3">
                    Administrative Decision & Verification Actions:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {/* Action 1: Verify Issue */}
                    <button
                      onClick={() => setShowVerifyModal(true)}
                      className="flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Verify Issue</span>
                    </button>

                    {/* Action 2: Request Investigation */}
                    <button
                      onClick={() =>
                        updateSignalStatus(
                          currentSignal.id,
                          'Investigation Initiated',
                          'Formal investigation dispatched to field operations.',
                          'Safety Review Board'
                        )
                      }
                      className="flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-all"
                    >
                      <Building className="w-4 h-4" />
                      <span>Request Investigation</span>
                    </button>

                    {/* Action 3: Dismiss Signal */}
                    <button
                      onClick={() => setShowDismissModal(true)}
                      className="flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
                    >
                      <XCircle className="w-4 h-4 text-slate-500" />
                      <span>Dismiss Signal</span>
                    </button>

                    {/* Action 4: Mark as Duplicate */}
                    <button
                      onClick={() =>
                        updateSignalStatus(
                          currentSignal.id,
                          'Duplicate',
                          'Merged into existing master infrastructure ticket.',
                          'Admin Triage'
                        )
                      }
                      className="flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
                    >
                      <Copy className="w-4 h-4 text-slate-500" />
                      <span>Mark Duplicate</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500">
                Select a signal from the queue to verify.
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: RESOLUTION LIFECYCLE TRACKING */}
      {activeSubTab === 'resolution' && (
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
            <h3 className="text-sm font-bold text-slate-900 mb-1">Active Remediation & Resolution Tracking</h3>
            <p className="text-xs text-slate-500 mb-6">
              Track issues through the operational lifecycle from verification to root-cause resolution.
            </p>

            <div className="space-y-6">
              {resolutionLifecycle.map((sig) => {
                const currentIdx = getStageIndex(sig.status);
                return (
                  <div
                    key={sig.id}
                    className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4 hover:border-slate-300 transition-all"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center space-x-3">
                        <span className="font-mono font-bold text-indigo-700 bg-white px-2.5 py-0.5 rounded border border-slate-200">
                          {sig.id}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900">{sig.title}</h4>
                        <span className="text-xs text-slate-500">• {sig.location}</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        {sig.status !== 'Resolved' && (
                          <button
                            onClick={() => {
                              setActiveSignalId(sig.id);
                              setShowResolveModal(true);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-2xs transition-all flex items-center space-x-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Mark Resolved</span>
                          </button>
                        )}
                        <button
                          onClick={() => viewSignalDetails(sig.id)}
                          className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 font-semibold text-xs hover:bg-slate-50"
                        >
                          Dossier
                        </button>
                      </div>
                    </div>

                    {/* Progress Bar of Stages */}
                    <div className="grid grid-cols-6 gap-1 text-center">
                      {stages.map((stage, idx) => {
                        const isDone = idx <= currentIdx;
                        const isCurrent = idx === currentIdx;
                        return (
                          <div key={idx} className="space-y-1">
                            <div
                              className={`h-2 rounded-full transition-all ${
                                isCurrent
                                  ? 'bg-indigo-600 ring-2 ring-indigo-200'
                                  : isDone
                                  ? 'bg-emerald-500'
                                  : 'bg-slate-200'
                              }`}
                            ></div>
                            <span
                              className={`text-[10px] block truncate font-medium ${
                                isCurrent ? 'text-indigo-700 font-bold' : isDone ? 'text-slate-800' : 'text-slate-400'
                              }`}
                            >
                              {stage}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Verification / Resolution Notes */}
                    <div className="p-3 bg-white rounded-xl border border-slate-200/80 text-xs text-slate-700 grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">
                          Verification Notes:
                        </span>
                        <p className="mt-0.5 text-slate-800">
                          {sig.verification.verificationNotes || 'Pending notes formulation.'}
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">
                          Resolution Outcome:
                        </span>
                        <p className="mt-0.5 text-slate-800">
                          {sig.verification.resolutionNotes || (
                            <span className="text-amber-600 italic">Work in progress by {sig.verification.responsibleDepartment || 'Operations'}</span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Modal: Verify Issue Confirmation */}
      {showVerifyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Verify Issue — {currentSignal.id}
                </h3>
              </div>
              <button onClick={() => setShowVerifyModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleVerifySubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1">
                  Verification Notes <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={verifyNotes}
                  onChange={(e) => setVerifyNotes(e.target.value)}
                  placeholder="e.g. Physical on-site testing confirmed water supply contamination."
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1">
                  Evidence / Physical Source <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={evidenceSource}
                  onChange={(e) => setEvidenceSource(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1">
                    Responsible Department
                  </label>
                  <input
                    type="text"
                    value={responsibleDept}
                    onChange={(e) => setResponsibleDept(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1">
                    Expected Resolution Date
                  </label>
                  <input
                    type="text"
                    value={expDate}
                    onChange={(e) => setExpDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1">
                  Action Taken / Immediate Dispatch
                </label>
                <input
                  type="text"
                  value={actionTaken}
                  onChange={(e) => setActionTaken(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowVerifyModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs"
                >
                  Confirm & Mark VERIFIED
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Mark Resolved */}
      {showResolveModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Check className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Mark Resolved — {currentSignal.id}
                </h3>
              </div>
              <button onClick={() => setShowResolveModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleResolveSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1">
                  Resolution Notes & Remediation Summary <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={resolutionNotes}
                  onChange={(e) => setResolutionNotes(e.target.value)}
                  placeholder="e.g. Water quality inspection completed. Maintenance team replaced the affected filter system. Retested clean."
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1">
                  Lead Department Sign-off
                </label>
                <input
                  type="text"
                  value={resolveDept || currentSignal.verification.responsibleDepartment}
                  onChange={(e) => setResolveDept(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowResolveModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs"
                >
                  Confirm RESOLVED
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Dismiss Signal */}
      {showDismissModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Dismiss Signal</h3>
              <button onClick={() => setShowDismissModal(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>
            <form onSubmit={handleDismissSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1">
                  Reason for Dismissal <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={dismissReason}
                  onChange={(e) => setDismissReason(e.target.value)}
                  placeholder="e.g. Physical inspection revealed no anomaly; false positive cluster."
                  className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="flex items-center justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowDismissModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold"
                >
                  Dismiss Signal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
