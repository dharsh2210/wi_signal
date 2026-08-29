import React, { useState } from 'react';
import { useSignal } from '../context/SignalContext';
import {
  Share2,
  Radio,
  Sparkles,
  Info,
  Layers,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Maximize2,
  Plus,
  RefreshCw,
  Eye,
  Sliders,
} from 'lucide-react';
import { ClusterNode, EmergingSignal } from '../types';

export const ReportClusterVisualizer: React.FC = () => {
  const {
    signals,
    selectedSignalId,
    setSelectedSignalId,
    submitAnonymousReport,
    viewSignalDetails,
    setActiveTab,
  } = useSignal();

  const signal = signals.find((s) => s.id === selectedSignalId) || signals[0];
  const [selectedNode, setSelectedNode] = useState<ClusterNode | null>(
    signal.sampleReports[0] || null
  );
  const [activeFilter, setActiveFilter] = useState<'All' | 'High Similarity' | 'Urgent'>('All');

  // Handle signal switch
  const handleSignalChange = (id: string) => {
    setSelectedSignalId(id);
    const newSig = signals.find((s) => s.id === id);
    if (newSig && newSig.sampleReports.length > 0) {
      setSelectedNode(newSig.sampleReports[0]);
    }
  };

  // Node positions in circular layout around center
  const nodes = signal.sampleReports;
  const center = { x: 380, y: 220 };
  const radius = 170;

  const filteredNodes = nodes.filter((n) => {
    if (activeFilter === 'High Similarity') return n.similarity >= 0.9;
    if (activeFilter === 'Urgent') return n.sentiment === 'Urgent';
    return true;
  });

  const handleSimulateWhisper = () => {
    submitAnonymousReport({
      description: 'Block B 3rd floor water fountain has cloudy sediment and strange odor.',
      category: signal.category,
      location: signal.location,
      severity: 'High',
    });
  };

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
              NLP Semantic Clustering Visualizer
            </span>
            <span className="text-xs text-slate-400">• High-dimensional vector projection</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Report Cluster Visualization
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Visualizing how disparate anonymous whispers converge into a coherent early-warning signal.
          </p>
        </div>

        {/* Signal Selector & Live Sim Button */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={signal.id}
            onChange={(e) => handleSignalChange(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-indigo-500 shadow-2xs"
          >
            {signals.map((s) => (
              <option key={s.id} value={s.id}>
                {s.id}: {s.title} ({s.metrics.relatedReportsCount} reports)
              </option>
            ))}
          </select>

          <button
            onClick={handleSimulateWhisper}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Simulate Incoming Whisper</span>
          </button>
        </div>
      </div>

      {/* Strong Visual Showcase Banner as mandated in prompt Section 7 */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 rounded-2xl shadow-lg border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>Cluster Formation Engine</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            Cluster: {signal.title}
          </h2>
          <p className="text-slate-400 text-xs max-w-xl">
            Semantic embeddings evaluate lexical, temporal, and spatial affinities across incoming anonymous reports.
          </p>
        </div>

        {/* Big visual statement: "27 Related Reports → 1 Emerging Signal" */}
        <div className="bg-slate-800/90 border border-indigo-500/40 px-6 py-4 rounded-2xl text-center shadow-inner shrink-0">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-300">
            Synthesis Ratio
          </div>
          <div className="text-xl sm:text-2xl font-extrabold text-white mt-0.5 tracking-tight flex items-center justify-center space-x-2">
            <span className="text-amber-400">{signal.metrics.relatedReportsCount} Related Reports</span>
            <span className="text-indigo-400">→</span>
            <span className="text-emerald-400">1 Emerging Signal</span>
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            Correlation Strength: <strong className="text-white">{signal.metrics.evidenceStrength}%</strong>
          </div>
        </div>
      </div>

      {/* Main Graph Canvas & Inspector Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: SVG Visual Canvas */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-2xs p-4 flex flex-col justify-between relative overflow-hidden">
          {/* Controls Bar on Top of Canvas */}
          <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-100 px-2">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-slate-700">Filter Nodes:</span>
              {(['All', 'High Similarity', 'Urgent'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    activeFilter === f
                      ? 'bg-slate-900 text-white font-semibold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <span className="text-slate-400 text-[11px]">Click nodes to inspect semantic match</span>
          </div>

          {/* Interactive SVG Node Diagram */}
          <div className="w-full h-[440px] flex items-center justify-center relative select-none">
            <svg className="w-full h-full" viewBox="0 0 760 440">
              {/* Background grid dots */}
              <defs>
                <pattern id="dotGrid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="#e2e8f0" />
                </pattern>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <rect width="100%" height="100%" fill="url(#dotGrid)" />

              {/* Pulsing halo rings around center hub */}
              <circle cx={center.x} cy={center.y} r="85" fill="#4f46e5" fillOpacity="0.04" />
              <circle cx={center.x} cy={center.y} r="65" fill="#4f46e5" fillOpacity="0.08" />

              {/* Connecting Lines between leaf nodes and center hub */}
              {filteredNodes.map((node, i) => {
                const angle = (i / filteredNodes.length) * 2 * Math.PI - Math.PI / 2;
                const nodeX = center.x + radius * Math.cos(angle);
                const nodeY = center.y + radius * Math.sin(angle);
                const isSelected = selectedNode?.id === node.id;

                return (
                  <g key={`line-${node.id}`}>
                    <line
                      x1={center.x}
                      y1={center.y}
                      x2={nodeX}
                      y2={nodeY}
                      stroke={isSelected ? '#4f46e5' : '#cbd5e1'}
                      strokeWidth={isSelected ? 3 : 1.5}
                      strokeDasharray={isSelected ? 'none' : '4 3'}
                      className="transition-all duration-300"
                    />
                    {/* Midpoint similarity badge */}
                    <g transform={`translate(${(center.x + nodeX) / 2}, ${(center.y + nodeY) / 2})`}>
                      <rect
                        x="-18"
                        y="-8"
                        width="36"
                        height="16"
                        rx="4"
                        fill={isSelected ? '#4f46e5' : '#f8fafc'}
                        stroke={isSelected ? '#4f46e5' : '#e2e8f0'}
                        strokeWidth="1"
                      />
                      <text
                        x="0"
                        y="3"
                        textAnchor="middle"
                        fontSize="9"
                        fontWeight="bold"
                        fill={isSelected ? '#ffffff' : '#64748b'}
                      >
                        {Math.round(node.similarity * 100)}%
                      </text>
                    </g>
                  </g>
                );
              })}

              {/* Central Hub Node: Emerging Signal */}
              <g
                transform={`translate(${center.x}, ${center.y})`}
                className="cursor-pointer group"
                onClick={() => viewSignalDetails(signal.id)}
              >
                <circle
                  cx="0"
                  cy="0"
                  r="45"
                  fill="#0f172a"
                  stroke="#6366f1"
                  strokeWidth="4"
                  className="shadow-lg drop-shadow-md"
                />
                <circle cx="0" cy="0" r="48" fill="none" stroke="#818cf8" strokeWidth="1" strokeDasharray="3 3" />
                <text x="0" y="-12" textAnchor="middle" fill="#818cf8" fontSize="10" fontWeight="bold">
                  EMERGING SIGNAL
                </text>
                <text x="0" y="3" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="800">
                  {signal.id}
                </text>
                <text x="0" y="16" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold">
                  {signal.metrics.evidenceStrength}% Evidence
                </text>
              </g>

              {/* Leaf Nodes: Individual Anonymous Reports */}
              {filteredNodes.map((node, i) => {
                const angle = (i / filteredNodes.length) * 2 * Math.PI - Math.PI / 2;
                const nodeX = center.x + radius * Math.cos(angle);
                const nodeY = center.y + radius * Math.sin(angle);
                const isSelected = selectedNode?.id === node.id;

                return (
                  <g
                    key={`node-${node.id}`}
                    transform={`translate(${nodeX}, ${nodeY})`}
                    className="cursor-pointer transition-transform duration-200 hover:scale-110"
                    onClick={() => setSelectedNode(node)}
                  >
                    <circle
                      cx="0"
                      cy="0"
                      r="22"
                      fill={isSelected ? '#4f46e5' : '#ffffff'}
                      stroke={isSelected ? '#4f46e5' : node.sentiment === 'Urgent' ? '#f43f5e' : '#94a3b8'}
                      strokeWidth={isSelected ? '3' : '2'}
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="bold"
                      fill={isSelected ? '#ffffff' : '#1e293b'}
                    >
                      {node.label.replace('Report ', '')}
                    </text>
                    {/* Label below node */}
                    <text
                      x="0"
                      y="32"
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight="600"
                      fill="#475569"
                    >
                      {node.reportRef}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs text-slate-600">
            <span>
              Showing {filteredNodes.length} semantically connected whisper nodes to <strong>{signal.id}</strong>
            </span>
            <button
              onClick={() => viewSignalDetails(signal.id)}
              className="text-indigo-600 font-bold hover:underline"
            >
              Open Signal Dossier →
            </button>
          </div>
        </div>

        {/* Right 1 Column: Node Excerpt & Semantic Inspector */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-400 pb-3 border-b border-slate-100">
              <Eye className="w-4 h-4 text-indigo-600" />
              <span>Whisper Node Inspector</span>
            </div>

            {selectedNode ? (
              <div className="space-y-4 mt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{selectedNode.label}</h3>
                    <span className="font-mono text-xs text-indigo-600 font-semibold">{selectedNode.reportRef}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {Math.round(selectedNode.similarity * 100)}% Similarity
                  </span>
                </div>

                {/* Excerpt */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Anonymized Excerpt
                  </span>
                  <p className="text-xs text-slate-800 leading-relaxed italic">
                    "{selectedNode.excerpt}"
                  </p>
                </div>

                {/* Metadata */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-[10px] text-slate-400 uppercase block">Location</span>
                    <span className="font-semibold text-slate-800">{selectedNode.location}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-[10px] text-slate-400 uppercase block">Time Ago</span>
                    <span className="font-semibold text-slate-800">{selectedNode.timeAgo}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-[10px] text-slate-400 uppercase block">NLP Sentiment</span>
                    <span className="font-semibold text-rose-600">{selectedNode.sentiment}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                    <span className="text-[10px] text-slate-400 uppercase block">Cluster ID</span>
                    <span className="font-semibold text-indigo-700">{signal.id}</span>
                  </div>
                </div>

                {/* Privacy Badge */}
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-800 flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Metadata stripped: Zero reporter telemetry retained.</span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500 mt-4">Select a report node on the canvas to inspect.</p>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100">
            <button
              onClick={() => viewSignalDetails(signal.id)}
              className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-all"
            >
              <span>Inspect Full Signal Dossier</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
