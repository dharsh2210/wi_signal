import React from 'react';
import { useSignal } from '../context/SignalContext';
import {
  Sparkles,
  Play,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Layers,
  Radio,
  FileCheck,
  BarChart3,
  X,
  HelpCircle,
} from 'lucide-react';

export const DemoTourModal: React.FC = () => {
  const {
    demoStep,
    isDemoActive,
    setIsDemoActive,
    runHackathonDemoStep,
    resetDemo,
  } = useSignal();

  if (!isDemoActive) return null;

  const demoStepsInfo = [
    {
      title: '1. Ingest Semantically Related Anonymous Reports',
      desc: 'Simulate 4 independent users submitting anonymous whispers concerning water smell/taste around Block B with disparate phrasing.',
      actionText: 'Submit Diverse Whispers & Trigger NLP',
      targetTab: 'submit',
    },
    {
      title: '2. Open Real-Time Admin Command Dashboard',
      desc: 'Inspect the executive KPI cards, incoming activity chart, and high-priority pending signals stream.',
      actionText: 'View Dashboard & Aggregations',
      targetTab: 'dashboard',
    },
    {
      title: '3. NLP Clustering & Semantic Grouping',
      desc: 'Observe the NLP clustering algorithm group 27 disparate reports into a single high-correlation cluster (#047).',
      actionText: 'Inspect Semantic Cluster Graph',
      targetTab: 'cluster-viz',
    },
    {
      title: '4. Emerging Signal Synthesis',
      desc: 'View synthesized issue title "Water Quality Concern", location "Block B", and 91% evidence strength metric.',
      actionText: 'Explore Emerging Signals',
      targetTab: 'signals',
    },
    {
      title: '5. Deep-Dive Signal Dossier',
      desc: 'Inspect connected report excerpts, cosine similarity scores, anomaly flags, and zero-knowledge guarantees.',
      actionText: 'Open Signal #047 Dossier',
      targetTab: 'signal-details',
    },
    {
      title: '6. AI Evidence Breakdown & Safety Disclaimer',
      desc: 'Review correlation metrics and the mandatory human-in-the-loop verification protocol.',
      actionText: 'Review AI Evidence Metrics',
      targetTab: 'signal-details',
    },
    {
      title: '7. Dispatch for Human Verification',
      desc: 'Assign an authorized on-site field investigator from Campus Facilities to test physical water supply.',
      actionText: 'Dispatch Field Inspector',
      targetTab: 'verification',
    },
    {
      title: '8. Complete Field Verification Sign-off',
      desc: 'Record spectrometer test findings, official notes, and mark signal status as VERIFIED.',
      actionText: 'Confirm Verification Notes',
      targetTab: 'verification',
    },
    {
      title: '9. Track Remediation to RESOLVED',
      desc: 'Follow the lifecycle bar as plumbing valve replacement is completed and issue is marked RESOLVED.',
      actionText: 'Sign Off Resolution',
      targetTab: 'verification',
    },
    {
      title: '10. Observe Live System Analytics',
      desc: 'See report ingestion velocity, 38.4% noise reduction rate, and resolution velocity update in real-time.',
      actionText: 'Complete Demo & View Analytics',
      targetTab: 'analytics',
    },
  ];

  const currentStep = demoStepsInfo[demoStep - 1] || demoStepsInfo[0];

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full animate-in slide-in-from-bottom-5 duration-300">
      <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-2xl border border-indigo-500/40 ring-1 ring-white/10 space-y-4">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-indigo-600/30 text-indigo-400 border border-indigo-500/30">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-indigo-400">
                Hackathon Presentation Guide
              </h4>
              <span className="text-[11px] text-slate-400 font-mono">
                Step {demoStep} of 10
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={resetDemo}
              title="Reset Demo Workflow"
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsDemoActive(false)}
              className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Current Step Description */}
        <div className="space-y-1.5">
          <h3 className="text-sm font-bold text-white">{currentStep.title}</h3>
          <p className="text-xs text-slate-300 leading-relaxed">{currentStep.desc}</p>
        </div>

        {/* Progress Dots */}
        <div className="flex items-center space-x-1.5 py-1">
          {demoStepsInfo.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 rounded-full transition-all ${
                idx + 1 === demoStep
                  ? 'w-6 bg-indigo-500'
                  : idx + 1 < demoStep
                  ? 'w-2 bg-emerald-500'
                  : 'w-2 bg-slate-700'
              }`}
            />
          ))}
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-between pt-1">
          <button
            onClick={() => setIsDemoActive(false)}
            className="text-xs text-slate-400 hover:text-white transition-colors"
          >
            Dismiss Tour
          </button>

          <button
            onClick={runHackathonDemoStep}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
          >
            <span>{currentStep.actionText}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
