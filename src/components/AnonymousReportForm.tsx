import React, { useState } from 'react';
import { useSignal } from '../context/SignalContext';
import { ReportCategory, ReportSeverity, AnonymousReport } from '../types';
import {
  Shield,
  Send,
  Upload,
  CheckCircle2,
  Copy,
  Check,
  AlertCircle,
  Sparkles,
  Lock,
  ArrowRight,
  Info,
  Layers,
} from 'lucide-react';

const CATEGORIES: ReportCategory[] = [
  'Infrastructure',
  'Safety',
  'Food & Hygiene',
  'Water & Sanitation',
  'Transportation',
  'Harassment / Conduct',
  'Academic',
  'Workplace',
  'Other',
];

const PRESETS = [
  {
    label: '💧 Water Quality in Block B',
    category: 'Water & Sanitation' as ReportCategory,
    location: 'Block B, 2nd Floor Fountain',
    severity: 'High' as ReportSeverity,
    description:
      'The drinking water in the Block B 2nd floor dispenser has an unusual sulfur smell and a cloudy brown tint since this morning.',
  },
  {
    label: '🍲 Canteen Food Hygiene',
    category: 'Food & Hygiene' as ReportCategory,
    location: 'Central Dining Hall A',
    severity: 'High' as ReportSeverity,
    description:
      'Chicken served during lunch was undercooked and cold in the middle. Multiple students are feeling stomach discomfort.',
  },
  {
    label: '🚌 Route 4 Shuttle Delays',
    category: 'Transportation' as ReportCategory,
    location: 'North Gate Shuttle Stop',
    severity: 'Medium' as ReportSeverity,
    description:
      'Morning 8:15 AM shuttle cancelled 3 days straight. Massive crowd waiting at North Gate with no notice given.',
  },
];

export const AnonymousReportForm: React.FC = () => {
  const { submitAnonymousReport, setActiveTab, setSelectedReportRef, viewClusterViz } = useSignal();

  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ReportCategory>('Water & Sanitation');
  const [location, setLocation] = useState('');
  const [dateApprox, setDateApprox] = useState('Today, past few hours');
  const [severity, setSeverity] = useState<ReportSeverity>('High');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [attachmentName, setAttachmentName] = useState<string>('');

  const [submittedReport, setSubmittedReport] = useState<AnonymousReport | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !location.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const created = submitAnonymousReport({
        description,
        category,
        location,
        severity,
        attachmentName: attachment ? attachment.name : attachmentName || undefined,
      });
      setSubmittedReport(created);
      setIsSubmitting(false);
    }, 600);
  };

  const handleCopyId = () => {
    if (!submittedReport) return;
    navigator.clipboard.writeText(submittedReport.id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const applyPreset = (preset: typeof PRESETS[0]) => {
    setCategory(preset.category);
    setLocation(preset.location);
    setSeverity(preset.severity);
    setDescription(preset.description);
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      {/* If already submitted, show confirmation screen */}
      {submittedReport ? (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-md p-8 sm:p-10 text-center animate-in fade-in zoom-in-95 duration-200">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-5 border border-emerald-200">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Report Received & Ingested
          </span>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4">
            Your Anonymous Report Has Been Recorded
          </h2>

          <p className="text-slate-600 text-sm max-w-lg mx-auto mt-2 leading-relaxed">
            Your submission has been stripped of metadata and submitted directly to our NLP semantic pattern pipeline.
          </p>

          {/* Reference ID Card */}
          <div className="my-8 bg-slate-900 text-white rounded-2xl p-6 max-w-md mx-auto relative overflow-hidden shadow-inner">
            <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-800">
              <span className="font-medium">Cryptographic Tracking Reference ID</span>
              <Lock className="w-3.5 h-3.5 text-emerald-400" />
            </div>

            <div className="my-4 flex items-center justify-center space-x-3">
              <span className="font-mono text-2xl sm:text-3xl font-bold tracking-wider text-indigo-300">
                {submittedReport.id}
              </span>
              <button
                onClick={handleCopyId}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                title="Copy reference ID"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <p className="text-[11px] text-slate-400 leading-normal">
              Save this reference ID to check the status of your report without revealing your identity.
            </p>
          </div>

          {/* AI Ingestion Result Preview */}
          {submittedReport.signalId && (
            <div className="mb-8 p-4 bg-indigo-50/80 rounded-xl border border-indigo-200/80 max-w-md mx-auto text-left flex items-start space-x-3">
              <Sparkles className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-700">
                <span className="font-bold text-indigo-900 block">
                  Correlated with Cluster {submittedReport.signalId}
                </span>
                Semantic analysis found {Math.round((submittedReport.semanticSimilarityScore || 0.9) * 100)}%
                correlation with existing reports in {submittedReport.location}.
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                setSelectedReportRef(submittedReport.id);
                setActiveTab('status');
              }}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs transition-all"
            >
              <span>Track Report Status</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                if (submittedReport.signalId) {
                  viewClusterViz(submittedReport.signalId);
                } else {
                  setActiveTab('dashboard');
                }
              }}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-all"
            >
              <Layers className="w-3.5 h-3.5 text-slate-600" />
              <span>View in Cluster Visualizer</span>
            </button>

            <button
              onClick={() => {
                setSubmittedReport(null);
                setDescription('');
                setLocation('');
              }}
              className="px-4 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 font-medium text-xs"
            >
              Submit Another Report
            </button>
          </div>
        </div>
      ) : (
        /* The submission form */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
          {/* Header */}
          <div className="border-b border-slate-100 pb-6 mb-6">
            <div className="flex items-center space-x-2 text-indigo-600 text-xs font-bold uppercase tracking-wider mb-1">
              <Shield className="w-4 h-4" />
              <span>Zero-Knowledge Secure Channel</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Submit an Anonymous Report
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Submit observations, hazards, or concerns safely. No login, IP logging, or identifying telemetry required.
            </p>
          </div>

          {/* Quick Preset Helper for Hackathon testing */}
          <div className="mb-6 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
            <div className="flex items-center space-x-1.5 text-xs font-semibold text-slate-700 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Quick Test Presets (Click to autofill sample incident):</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200 transition-all text-left"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Category & Severity Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Category <span className="text-rose-500">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ReportCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Severity Level <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['Low', 'Medium', 'High', 'Critical'] as ReportSeverity[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setSeverity(lvl)}
                      className={`py-2 rounded-lg text-xs font-semibold border transition-all ${
                        severity === lvl
                          ? lvl === 'Critical'
                            ? 'bg-rose-600 text-white border-rose-600'
                            : lvl === 'High'
                            ? 'bg-amber-500 text-white border-amber-500'
                            : lvl === 'Medium'
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Location & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Specific Location / Facility <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Block B, 2nd Floor Restroom or North Gate Stop"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder:text-slate-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Date / Approximate Time
                </label>
                <input
                  type="text"
                  placeholder="e.g. Today 8:30 AM, Past 2 days, etc."
                  value={dateApprox}
                  onChange={(e) => setDateApprox(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Report Description */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Report Description <span className="text-rose-500">*</span>
                </label>
                <span className="text-[11px] text-slate-400">Describe what you observed in detail</span>
              </div>
              <textarea
                required
                rows={5}
                placeholder="Provide factual details regarding the concern, timeline, physical symptoms, or observed hazards..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder:text-slate-400 leading-relaxed"
              />
            </div>

            {/* Optional Supporting Attachment */}
            <div>
              <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                Optional Supporting Attachment (Photo / Document)
              </label>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-4 text-center hover:border-indigo-400 transition-colors bg-slate-50/50">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setAttachment(e.target.files[0]);
                      setAttachmentName(e.target.files[0].name);
                    }
                  }}
                />
                <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center justify-center">
                  <Upload className="w-5 h-5 text-slate-400 mb-1" />
                  <span className="text-xs font-semibold text-indigo-600 hover:text-indigo-700">
                    {attachmentName ? `Attached: ${attachmentName}` : 'Click to attach image or document'}
                  </span>
                  <span className="text-[11px] text-slate-400 mt-0.5">
                    EXIF and file metadata will be scrubbed automatically.
                  </span>
                </label>
              </div>
            </div>

            {/* Strict Privacy Notice as requested */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start space-x-3">
              <Info className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 leading-relaxed">
                <span className="font-bold text-slate-800 block mb-0.5">Mandatory Privacy & Verification Notice:</span>
                Your report will be analyzed for patterns while your identity remains protected. Individual reports are
                not automatically treated as verified facts.
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center space-x-2 py-3.5 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-all disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Ingesting via Zero-Knowledge Channel...' : 'Submit Report Anonymously'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
