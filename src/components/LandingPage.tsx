import React from 'react';
import { useSignal } from '../context/SignalContext';
import {
  ShieldCheck,
  Radio,
  FilePlus,
  Sparkles,
  ArrowRight,
  Lock,
  Cpu,
  CheckCircle2,
  Users,
  Search,
  Activity,
  Layers,
  HelpCircle,
  EyeOff,
  Flame,
  Check,
} from 'lucide-react';

interface LandingPageProps {
  onOpenDemoModal: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenDemoModal }) => {
  const { setActiveTab, setActiveRole, signals, reports } = useSignal();

  const activeSignals = signals.filter((s) => s.status !== 'Resolved' && s.status !== 'Dismissed');

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Top Banner Notice */}
      <div className="bg-slate-900 text-white text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span className="font-semibold text-slate-200">National Hackathon Project:</span>
            <span className="text-slate-300">
              Enterprise AI Early-Warning & Privacy-Preserving Signal Detection Engine
            </span>
          </div>
          <button
            onClick={onOpenDemoModal}
            className="flex items-center space-x-1.5 text-indigo-300 hover:text-white font-semibold transition-colors"
          >
            <span>Launch Live Hackathon Demo (2-Min Flow)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200/80 text-indigo-700 text-xs font-semibold mb-6">
          <Radio className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
          <span>Zero-Knowledge Anonymous Intelligence Platform</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Turning Anonymous Voices into <br />
          <span className="bg-gradient-to-r from-indigo-600 to-indigo-800 bg-clip-text text-transparent">
            Actionable Early Warnings
          </span>
        </h1>

        {/* Supporting Text */}
        <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          WhisperWall: Signal uses AI to identify meaningful patterns across anonymous reports, helping organizations
          detect emerging issues earlier while protecting the identity of individuals.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => {
              setActiveRole('reporter');
              setActiveTab('submit');
            }}
            className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
          >
            <FilePlus className="w-4 h-4 text-indigo-200" />
            <span>Report Anonymously</span>
          </button>

          <button
            onClick={() => {
              const el = document.getElementById('how-it-works');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-semibold text-sm border border-slate-200 shadow-xs transition-all"
          >
            <span>View How It Works</span>
            <ArrowRight className="w-4 h-4 text-slate-400" />
          </button>

          <button
            onClick={() => {
              setActiveRole('admin');
              setActiveTab('dashboard');
            }}
            className="flex items-center space-x-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm shadow-xs transition-all"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Open Admin Dashboard</span>
          </button>
        </div>

        {/* Core Visual Workflow requested in prompt */}
        <div className="mt-16 pt-10 border-t border-slate-200/80">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">
            The Signal Ingestion & Verification Lifecycle
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 max-w-4xl mx-auto">
            {[
              {
                step: '01',
                title: 'Anonymous Reports',
                desc: 'Zero-knowledge submissions',
                icon: EyeOff,
                bg: 'bg-slate-50',
                border: 'border-slate-200',
              },
              {
                step: '02',
                title: 'AI Analysis',
                desc: 'Semantic NLP clustering',
                icon: Cpu,
                bg: 'bg-indigo-50/60',
                border: 'border-indigo-200',
              },
              {
                step: '03',
                title: 'Emerging Signals',
                desc: 'Correlated patterns formed',
                icon: Radio,
                bg: 'bg-amber-50/70',
                border: 'border-amber-200',
              },
              {
                step: '04',
                title: 'Human Verification',
                desc: 'Physical inspection by staff',
                icon: CheckCircle2,
                bg: 'bg-blue-50/70',
                border: 'border-blue-200',
              },
              {
                step: '05',
                title: 'Action & Resolution',
                desc: 'Root cause fixed',
                icon: ShieldCheck,
                bg: 'bg-emerald-50/70',
                border: 'border-emerald-200',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border ${item.border} ${item.bg} text-left transition-all hover:shadow-sm`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-slate-400">{item.step}</span>
                    <Icon className="w-4 h-4 text-slate-700" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 leading-snug">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-1">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3 Professional Feature Cards requested in prompt */}
      <section className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Enterprise Architecture Built on Trust & Rigor
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Why leading institutions deploy WhisperWall: Signal for campus and organizational safety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6 text-slate-900" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Privacy-Preserving</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Anonymous reporting with minimal identity exposure. Zero personal data required, cryptographically
                hashed tracking tokens, and strict identity-data separation.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-medium text-slate-700">
              <Check className="w-3.5 h-3.5 text-emerald-600 mr-1.5" />
              <span>Zero IP logging & encrypted receipts</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-2xl border border-indigo-200/80 shadow-xs hover:border-indigo-300 transition-all flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-bl-full -z-0"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center mb-4">
                <Cpu className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">AI-Assisted Detection</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Semantic clustering, duplicate detection, temporal grouping, and trend analysis. Correlates disparate
                anonymous reports into coherent early warnings.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-medium text-indigo-700 relative z-10">
              <Check className="w-3.5 h-3.5 text-indigo-600 mr-1.5" />
              <span>Semantic NLP + noise suppression</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-slate-900" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Human-Verified</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                AI identifies signals; authorized personnel verify the underlying issue. The system never accepts
                rumors as facts without physical or operational confirmation.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center text-xs font-medium text-slate-700">
              <Check className="w-3.5 h-3.5 text-emerald-600 mr-1.5" />
              <span>Strict human-in-the-loop governance</span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Emerging Signals Showcase section */}
      <section className="max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-800">
            <div>
              <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Activity className="w-4 h-4" />
                <span>Live Signal Intelligence Stream</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">Active Emerging Signals Overview</h3>
              <p className="text-slate-400 text-sm mt-1">
                Real-time pattern clusters identified across {reports.length} anonymous submissions.
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => {
                  setActiveRole('admin');
                  setActiveTab('signals');
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all flex items-center space-x-1.5"
              >
                <span>View All Emerging Signals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            {activeSignals.slice(0, 3).map((sig) => (
              <div
                key={sig.id}
                onClick={() => {
                  setActiveRole('admin');
                  setActiveTab('signal-details');
                }}
                className="bg-slate-800/80 hover:bg-slate-850 p-5 rounded-2xl border border-slate-700/80 cursor-pointer transition-all hover:border-indigo-500/50 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono text-indigo-300 font-bold bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-800/60">
                    {sig.id}
                  </span>
                  <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {sig.status}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                  {sig.title}
                </h4>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2">{sig.summary}</p>
                <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-medium">{sig.metrics.relatedReportsCount} reports</span>
                  <span className="text-indigo-400 font-bold">{sig.metrics.evidenceStrength}% Evidence</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Dive / How it works */}
      <section id="how-it-works" className="max-w-5xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
            Methodology & Safeguards
          </span>
          <h2 className="text-3xl font-bold text-slate-900 mt-1">How WhisperWall: Signal Works</h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto mt-2">
            An end-to-end framework transforming fragmented whispers into verified organizational improvements.
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold font-mono text-sm shrink-0">
                01
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">1. Anonymous Ingestion with Zero-Knowledge Hash</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Reporters submit concerns without accounts or identity requirements. A cryptographic tracking code
                  (e.g., <code className="font-mono text-indigo-600 font-semibold">WW-2026-04721</code>) is issued solely
                  to the reporter to track status privately.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setActiveRole('reporter');
                setActiveTab('submit');
              }}
              className="shrink-0 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
            >
              Try Submission
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold font-mono text-sm shrink-0">
                02
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">2. Semantic Clustering & Noise Filtering</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Our NLP engine extracts semantic meaning, suppresses spam duplicates, and computes semantic vector
                  similarities across time and geography to cluster related whispers into an emerging signal.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setActiveRole('admin');
                setActiveTab('cluster-viz');
              }}
              className="shrink-0 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
            >
              Open Cluster Visualizer
            </button>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold font-mono text-sm shrink-0">
                03
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">3. Human-in-the-Loop Verification & Resolution</h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  An authorized administrator conducts on-site checks (water sample testing, electrical inspection, food
                  temperature audit), records verifiable evidence, dispatches remediation, and marks the issue resolved.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setActiveRole('admin');
                setActiveTab('verification');
              }}
              className="shrink-0 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold"
            >
              View Verification Board
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Radio className="w-4 h-4 text-indigo-600" />
            <span className="font-bold text-slate-800">WhisperWall: Signal</span>
            <span>— AI detects patterns; humans verify reality.</span>
          </div>
          <div className="flex items-center space-x-4">
            <button onClick={() => setActiveTab('privacy')} className="hover:text-indigo-600">
              Privacy Architecture
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('status')} className="hover:text-indigo-600">
              Status Portal
            </button>
            <span>•</span>
            <button onClick={() => setActiveTab('dashboard')} className="hover:text-indigo-600">
              Admin Gateway
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
