import React, { useState } from 'react';
import { useSignal } from '../context/SignalContext';
import {
  Radio,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Filter,
  Layers,
  Sparkles,
  ShieldAlert,
  Search,
  ExternalLink,
  ChevronRight,
  Eye,
  RefreshCw,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  Legend,
} from 'recharts';
import { REPORT_ACTIVITY_30_DAYS, CATEGORY_DISTRIBUTION } from '../data/mockData';

export const AdminDashboard: React.FC = () => {
  const {
    signals,
    reports,
    viewSignalDetails,
    viewClusterViz,
    setActiveTab,
    triggerAIClusterRecalculation,
    isAnalyzing,
  } = useSignal();

  const [timeRange, setTimeRange] = useState('30d');

  const activeSignalsCount = signals.filter(
    (s) => s.status !== 'Resolved' && s.status !== 'Dismissed'
  ).length;

  const requiresReviewCount = signals.filter(
    (s) => s.status === 'Requires Verification' || s.status === 'Under Review'
  ).length;

  const verifiedCount = signals.filter(
    (s) => s.status === 'Verified' || s.status === 'Action Taken'
  ).length;

  const resolvedCount = signals.filter((s) => s.status === 'Resolved').length;

  // Priority Signals (Top 3 active)
  const prioritySignals = signals
    .filter((s) => s.status !== 'Resolved')
    .slice(0, 3);

  const getSeverityBadge = (sev: string) => {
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Requires Verification':
        return 'bg-rose-50 text-rose-700 border-rose-200 font-bold';
      case 'Under Review':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Investigation Initiated':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Verified':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Action Taken':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Resolved':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="p-6 sm:p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
              Live Intelligence Ingestion
            </span>
            <span className="text-xs text-slate-400">• Continuous NLP vector indexing</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Organizational Intelligence Dashboard
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Monitor emerging patterns across anonymous reports.
          </p>
        </div>

        {/* Quick controls */}
        <div className="flex items-center space-x-3">
          <button
            onClick={triggerAIClusterRecalculation}
            disabled={isAnalyzing}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin text-indigo-600' : 'text-slate-500'}`} />
            <span>{isAnalyzing ? 'Recalculating Clusters...' : 'Re-index Clusters'}</span>
          </button>

          <button
            onClick={() => setActiveTab('cluster-viz')}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-200" />
            <span>Open Cluster Visualizer</span>
          </button>
        </div>
      </div>

      {/* Top 5 KPI Cards requested in prompt */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Card 1: Active Signals (12) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Active Signals</span>
            <div className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Radio className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 tracking-tight">12</div>
          <div className="flex items-center text-[11px] text-emerald-600 font-semibold mt-2">
            <TrendingUp className="w-3.5 h-3.5 mr-1" />
            <span>+2 new clusters this week</span>
          </div>
        </div>

        {/* Card 2: Reports This Week (184) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Reports This Week</span>
            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 tracking-tight">184</div>
          <div className="flex items-center text-[11px] text-slate-500 font-medium mt-2">
            <span>Filtered from 218 whispers</span>
          </div>
        </div>

        {/* Card 3: Signals Requiring Review (7) */}
        <div className="bg-white p-5 rounded-2xl border border-rose-200/90 bg-rose-50/20 shadow-2xs hover:border-rose-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700">Requiring Review</span>
            <div className="w-7 h-7 rounded-lg bg-rose-100 flex items-center justify-center text-rose-700 font-bold">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-rose-700 tracking-tight">7</div>
          <div className="flex items-center text-[11px] text-rose-600 font-semibold mt-2">
            <span>High correlation strength</span>
          </div>
        </div>

        {/* Card 4: Verified Issues (24) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-slate-300 transition-all">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Verified Issues</span>
            <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 tracking-tight">24</div>
          <div className="flex items-center text-[11px] text-slate-500 font-medium mt-2">
            <span>Human-verified on-site</span>
          </div>
        </div>

        {/* Card 5: Resolved (18) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:border-slate-300 transition-all col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Resolved</span>
            <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-700">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-slate-900 tracking-tight">18</div>
          <div className="flex items-center text-[11px] text-emerald-600 font-semibold mt-2">
            <span>94.2% satisfaction rate</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Charts on Left (2 columns), Priority Signals on Right (1 column) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Activity Trend + Category Distribution */}
        <div className="lg:col-span-2 space-y-6">
          {/* Chart 1: Report Activity (30 Days) */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Report Activity</h3>
                <p className="text-xs text-slate-500">
                  Daily anonymous submission volume over the last 30 days
                </p>
              </div>
              <div className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-lg text-xs font-medium">
                <button
                  onClick={() => setTimeRange('7d')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    timeRange === '7d' ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  7 Days
                </button>
                <button
                  onClick={() => setTimeRange('30d')}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    timeRange === '30d' ? 'bg-white text-slate-900 font-semibold shadow-2xs' : 'text-slate-600'
                  }`}
                >
                  30 Days
                </button>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={REPORT_ACTIVITY_30_DAYS}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorReports" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    axisLine={{ stroke: '#e2e8f0' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#64748b' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderRadius: '12px',
                      border: 'none',
                      color: '#fff',
                      fontSize: '12px',
                    }}
                    labelStyle={{ color: '#94a3b8', fontWeight: 600 }}
                  />
                  <Area
                    type="monotone"
                    dataKey="reports"
                    name="Anonymous Reports"
                    stroke="#4f46e5"
                    strokeWidth={2.5}
                    fillOpacity={1}
                    fill="url(#colorReports)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Emerging Signals by Category */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Emerging Signals by Category</h3>
                <p className="text-xs text-slate-500">
                  Cluster concentration across operational domains
                </p>
              </div>
              <button
                onClick={() => setActiveTab('analytics')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center space-x-1"
              >
                <span>Full Analytics</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={CATEGORY_DISTRIBUTION}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {CATEGORY_DISTRIBUTION.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderRadius: '10px',
                        border: 'none',
                        color: '#fff',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Custom Legend */}
              <div className="space-y-2 text-xs">
                {CATEGORY_DISTRIBUTION.map((cat, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      ></span>
                      <span className="text-slate-700 font-medium">{cat.name}</span>
                    </div>
                    <span className="font-bold text-slate-900">{cat.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Priority Signals Panel */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs flex flex-col h-full">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></div>
                <h3 className="text-base font-bold text-slate-900">Priority Signals</h3>
              </div>
              <button
                onClick={() => setActiveTab('signals')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700"
              >
                View All ({signals.length})
              </button>
            </div>

            <p className="text-xs text-slate-500 mt-2 mb-4">
              Highest evidence strength clusters requiring operational attention.
            </p>

            {/* Realistic Priority Signals List as requested in prompt */}
            <div className="space-y-4 flex-1">
              {prioritySignals.map((sig) => (
                <div
                  key={sig.id}
                  onClick={() => viewSignalDetails(sig.id)}
                  className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-white hover:border-indigo-300 hover:shadow-xs transition-all cursor-pointer group"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200/60">
                      {sig.id}
                    </span>
                    <span
                      className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-md border ${getStatusBadge(
                        sig.status
                      )}`}
                    >
                      {sig.status}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {sig.title}
                  </h4>

                  <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-200/60 text-xs">
                    <div>
                      <span className="text-slate-400 text-[11px] block">Reports</span>
                      <span className="font-bold text-slate-800">{sig.metrics.relatedReportsCount} related</span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px] block">Severity</span>
                      <span
                        className={`text-[11px] font-bold px-1.5 py-0.2 rounded border ${getSeverityBadge(
                          sig.metrics.severity
                        )}`}
                      >
                        {sig.metrics.severity}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px] block">Trend</span>
                      <span className="font-semibold text-slate-700 flex items-center">
                        {sig.metrics.trend === 'Increasing' ? (
                          <TrendingUp className="w-3 h-3 text-rose-500 mr-1" />
                        ) : (
                          <TrendingDown className="w-3 h-3 text-emerald-500 mr-1" />
                        )}
                        {sig.metrics.trend}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px] block">Evidence Strength</span>
                      <span className="font-extrabold text-indigo-600">{sig.metrics.evidenceStrength}%</span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-end space-x-2 text-[11px] font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                    <span>Inspect Dossier</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Action Drawer */}
            <div className="mt-6 pt-4 border-t border-slate-100">
              <button
                onClick={() => setActiveTab('verification')}
                className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-all shadow-xs"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Open Human Verification Queue</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
