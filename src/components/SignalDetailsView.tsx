import React, { useState } from 'react';
import { useSignal } from '../context/SignalContext';
import {
  Radio,
  ArrowLeft,
  Calendar,
  MapPin,
  TrendingUp,
  TrendingDown,
  Cpu,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ShieldCheck,
  FileText,
  Share2,
  Info,
  Check,
  XCircle,
  Building,
} from 'lucide-react';
import { SignalStatus } from '../types';

export const SignalDetailsView: React.FC = () => {
  const {
    signals,
    selectedSignalId,
    setSelectedSignalId,
    setActiveTab,
    viewClusterViz,
    verifySignal,
    updateSignalStatus,
    resolveSignal,
  } = useSignal();

  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verifyNotes, setVerifyNotes] = useState('');
  const [evidenceSource, setEvidenceSource] = useState('On-site physical inspection & chemical spectrometer test');
  const [actionPlan, setActionPlan] = useState('Immediate facility maintenance crew dispatch');
  const [respDept, setRespDept] = useState('Campus Facilities & Environmental Health');
  const [expDate, setExpDate] = useState('31 Aug 2026');

  const signal = signals.find((s) => s.id === selectedSignalId) || signals[0];

  if (!signal) {
    return (
      <div className="p-8 text-center">
        <p className="text-slate-500">Signal not found.</p>
        <button
          onClick={() => setActiveTab('signals')}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold"
        >
          Return to Signals
        </button>
      </div>
    );
  }

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    verifySignal(signal.id, {
      verificationNotes: verifyNotes || 'Confirmed through physical site survey and environmental testing.',
      evidenceSource,
      actionTaken: actionPlan,
      responsibleDepartment: respDept,
      expectedResolutionDate: expDate,
    });
    setShowVerifyModal(false);
  };

  const getSeverityStyle = (sev: string) => {
    switch (sev) {
      case 'Critical':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'High':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Medium':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      default:
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <div className="p-6 sm:p-8 max-w-6xl mx-auto space-y-8">
      {/* Top Breadcrumb & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <button
          onClick={() => setActiveTab('signals')}
          className="flex items-center space-x-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Emerging Signals</span>
        </button>

        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => viewClusterViz(signal.id)}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            <span>Interactive Cluster Visualizer</span>
          </button>

          {signal.status !== 'Verified' && signal.status !== 'Resolved' && (
            <button
              onClick={() => setShowVerifyModal(true)}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-200" />
              <span>Verify Issue</span>
            </button>
          )}

          <button
            onClick={() => setActiveTab('verification')}
            className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-all"
          >
            Resolution Board
          </button>
        </div>
      </div>

      {/* Main Signal Header Section */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-2xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="font-mono text-sm font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-200">
              {signal.id}
            </span>
            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
              {signal.category}
            </span>
            <span className="flex items-center text-xs font-medium text-slate-500">
              <MapPin className="w-3.5 h-3.5 mr-1 text-slate-400" />
              {signal.location}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-400 font-medium">Status:</span>
            <span className="text-xs uppercase font-extrabold px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              {signal.status}
            </span>
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Signal #{signal.id.replace('SIG-', '')} — {signal.title}
          </h1>
          <div className="mt-3 text-sm text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200/80 leading-relaxed">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
              Cluster Synthesis Summary
            </h4>
            {signal.summary}
          </div>
        </div>

        {/* Signal Metrics Grid */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Signal Metrics
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">Related Reports</span>
              <span className="text-lg font-extrabold text-slate-900 mt-0.5 block">
                {signal.metrics.relatedReportsCount}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">First Detected</span>
              <span className="text-xs font-bold text-slate-800 mt-1 block truncate">
                {signal.metrics.firstDetected}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">Latest Report</span>
              <span className="text-xs font-bold text-slate-800 mt-1 block truncate">
                {signal.metrics.latestReport}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">Severity</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded border inline-block mt-0.5 ${getSeverityStyle(signal.metrics.severity)}`}>
                {signal.metrics.severity}
              </span>
            </div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
              <span className="text-[10px] text-slate-500 uppercase font-semibold block">Trend</span>
              <span className="text-xs font-bold text-slate-800 mt-1 flex items-center">
                {signal.metrics.trend === 'Increasing' ? (
                  <TrendingUp className="w-3.5 h-3.5 text-rose-500 mr-1" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 text-emerald-500 mr-1" />
                )}
                {signal.metrics.trend}
              </span>
            </div>
            <div className="p-3 bg-indigo-50/70 rounded-xl border border-indigo-200/80">
              <span className="text-[10px] text-indigo-700 uppercase font-semibold block">Correlation Strength</span>
              <span className="text-lg font-extrabold text-indigo-700 mt-0.5 block">
                {signal.metrics.evidenceStrength}%
              </span>
            </div>
          </div>
        </div>

        {/* AI Analysis Breakdown as requested in prompt */}
        <div className="p-6 bg-slate-900 text-white rounded-2xl border border-slate-800">
          <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Cpu className="w-4 h-4" />
            <span>AI Pattern & Correlation Analysis</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 block">Semantic Similarity</span>
              <span className="text-sm font-bold text-emerald-400 mt-1 block">
                {signal.metrics.semanticSimilarity}
              </span>
            </div>
            <div className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 block">Temporal Correlation</span>
              <span className="text-sm font-bold text-indigo-300 mt-1 block">
                {signal.metrics.temporalCorrelation}
              </span>
            </div>
            <div className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 block">Location Correlation</span>
              <span className="text-sm font-bold text-indigo-300 mt-1 block">
                {signal.metrics.locationCorrelation}
              </span>
            </div>
            <div className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 block">Duplicate Reports</span>
              <span className="text-sm font-bold text-slate-200 mt-1 block">
                {signal.metrics.duplicateReportsRemoved} pruned / merged
              </span>
            </div>
            <div className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-700">
              <span className="text-[11px] text-slate-400 block">Anomalous Reports</span>
              <span className="text-sm font-bold text-slate-200 mt-1 block">
                {signal.metrics.anomalousReportsFlagged} flagged & isolated
              </span>
            </div>
          </div>
        </div>

        {/* Mandatory Important Disclaimer as requested in prompt */}
        <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 leading-relaxed">
            <span className="font-bold block mb-0.5">Important Safety & Verification Disclaimer:</span>
            AI-generated signals represent patterns within submitted reports and do not establish that the reported
            event is factually true. Human verification is required.
          </div>
        </div>
      </div>

      {/* Cluster Excerpts & Visual Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sample Reports in this cluster */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              <h3 className="text-base font-bold text-slate-900">
                Connected Anonymous Excerpts ({signal.sampleReports.length})
              </h3>
            </div>
            <button
              onClick={() => viewClusterViz(signal.id)}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
            >
              <span>View Semantic Graph</span>
              <Layers className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>

          <div className="space-y-3">
            {signal.sampleReports.map((report) => (
              <div
                key={report.id}
                className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white transition-all space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900">{report.label}</span>
                    <span className="font-mono text-[11px] text-slate-500 bg-slate-200/70 px-1.5 py-0.2 rounded">
                      {report.reportRef}
                    </span>
                    <span className="text-slate-400">• {report.location}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-indigo-600">
                    Similarity: {Math.round(report.similarity * 100)}%
                  </span>
                </div>

                <p className="text-xs text-slate-700 italic bg-white p-2.5 rounded-lg border border-slate-100">
                  "{report.excerpt}"
                </p>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                  <span>Received {report.timeAgo}</span>
                  <span className="font-semibold text-slate-600">
                    Sentiment: <span className="text-rose-600">{report.sentiment}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verification Trail & Audit Log */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">Governance Trail</h3>
          </div>

          {signal.verification.verifiedAt ? (
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 space-y-2 text-xs">
              <div className="flex items-center space-x-1.5 text-emerald-800 font-bold">
                <Check className="w-4 h-4" />
                <span>Verified by {signal.verification.verifiedByRole}</span>
              </div>
              <p className="text-slate-700">{signal.verification.verificationNotes}</p>
              <div className="pt-2 border-t border-emerald-200/60 text-[11px] text-slate-600">
                <strong>Assigned:</strong> {signal.verification.responsibleDepartment}
              </div>
            </div>
          ) : (
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-2">
              <div className="flex items-center space-x-1 text-amber-700 font-semibold">
                <Clock className="w-3.5 h-3.5" />
                <span>Pending Human Physical Verification</span>
              </div>
              <p className="text-[11px] text-slate-500">
                This cluster has not been field-verified by authorized staff yet.
              </p>
              <button
                onClick={() => setShowVerifyModal(true)}
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-xs transition-colors"
              >
                Conduct Verification
              </button>
            </div>
          )}

          {/* Chronological History */}
          <div className="space-y-3 pt-2">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Signal Evolution History
            </h4>
            <div className="space-y-3 text-xs">
              {signal.history.map((hist, idx) => (
                <div key={idx} className="border-l-2 border-slate-200 pl-3 py-0.5 space-y-0.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-slate-800">{hist.stage}</span>
                    <span className="text-slate-400">{hist.timestamp}</span>
                  </div>
                  <p className="text-slate-600 text-[11px]">{hist.note}</p>
                  <span className="text-[10px] font-mono text-slate-400">By: {hist.actor}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Verify Issue Modal */}
      {showVerifyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Human Verification Form — {signal.id}
                </h3>
              </div>
              <button
                onClick={() => setShowVerifyModal(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Confirm that an authorized human inspection or operational review was conducted before marking this issue
              verified.
            </p>

            <form onSubmit={handleVerifySubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1">
                  Verification Notes & Findings <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={3}
                  value={verifyNotes}
                  onChange={(e) => setVerifyNotes(e.target.value)}
                  placeholder="e.g. Physical water testing in Block B confirmed presence of elevated sediment and broken valve."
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
                    value={respDept}
                    onChange={(e) => setRespDept(e.target.value)}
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
                  Action Taken / Immediate Remediation
                </label>
                <input
                  type="text"
                  value={actionPlan}
                  onChange={(e) => setActionPlan(e.target.value)}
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
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-xs"
                >
                  Confirm & Mark Verified
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
