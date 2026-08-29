import React, { useState } from 'react';
import { useSignal } from '../context/SignalContext';
import {
  Radio,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Layers,
  CheckCircle2,
  AlertTriangle,
  SlidersHorizontal,
  ChevronDown,
  Sparkles,
  MapPin,
  Calendar,
  Eye,
} from 'lucide-react';
import { ReportCategory, ReportSeverity, SignalStatus } from '../types';

export const EmergingSignalsList: React.FC = () => {
  const { signals, viewSignalDetails, viewClusterViz, setActiveTab } = useSignal();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const categories = ['All', 'Water & Sanitation', 'Food & Hygiene', 'Infrastructure', 'Transportation', 'Safety'];
  const severities = ['All', 'Critical', 'High', 'Medium', 'Low'];
  const statuses = [
    'All',
    'Requires Verification',
    'Under Review',
    'Investigation Initiated',
    'Verified',
    'Action Taken',
    'Resolved',
  ];

  const locations = [
    'All',
    'Block B',
    'Central Dining Hall A',
    'Science Complex',
    'North Shuttle Loop',
    'Hostel Block C',
    'IT Services Data Center',
  ];

  // Filter signals
  const filteredSignals = signals.filter((sig) => {
    const matchesSearch =
      sig.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sig.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sig.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sig.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCat = selectedCategory === 'All' || sig.category === selectedCategory;
    const matchesSev = selectedSeverity === 'All' || sig.metrics.severity === selectedSeverity;
    const matchesStatus = selectedStatus === 'All' || sig.status === selectedStatus;
    const matchesLoc =
      selectedLocation === 'All' ||
      sig.location.toLowerCase().includes(selectedLocation.toLowerCase());

    return matchesSearch && matchesCat && matchesSev && matchesStatus && matchesLoc;
  });

  const getSeverityStyle = (sev: ReportSeverity) => {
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

  const getStatusStyle = (status: SignalStatus) => {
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
    <div className="p-6 sm:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
              Pattern Aggregation
            </span>
            <span className="text-xs text-slate-400">• Multi-report clustering</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Emerging Signals</h1>
          <p className="text-sm text-slate-600 mt-1">
            Synthesized issue clusters derived from semantic NLP correlations across anonymous whispers.
          </p>
        </div>

        {/* View mode toggle */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setViewMode('cards')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'cards' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Card View
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                viewMode === 'table' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
              }`}
            >
              Table View
            </button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by signal title, location, ID, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder:text-slate-400"
            />
          </div>

          {/* Category Dropdown */}
          <div className="w-full md:w-48">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  Category: {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Severity Dropdown */}
          <div className="w-full md:w-40">
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            >
              {severities.map((sev) => (
                <option key={sev} value={sev}>
                  Severity: {sev}
                </option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div className="w-full md:w-48">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 font-medium focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
            >
              {statuses.map((st) => (
                <option key={st} value={st}>
                  Status: {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active count & clear */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>
            Showing <strong className="text-slate-900">{filteredSignals.length}</strong> of{' '}
            <strong className="text-slate-900">{signals.length}</strong> signals
          </span>
          {(searchQuery || selectedCategory !== 'All' || selectedSeverity !== 'All' || selectedStatus !== 'All') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedSeverity('All');
                setSelectedStatus('All');
                setSelectedLocation('All');
              }}
              className="text-indigo-600 hover:text-indigo-700 font-semibold"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Signals Content View */}
      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredSignals.map((sig) => (
            <div
              key={sig.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-2xs hover:border-slate-300 hover:shadow-xs transition-all p-6 flex flex-col justify-between"
            >
              <div>
                {/* Card Top */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200/80">
                      SIGNAL #{sig.id.replace('SIG-', '')}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                      {sig.category}
                    </span>
                  </div>
                  <span
                    className={`text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full border ${getStatusStyle(
                      sig.status
                    )}`}
                  >
                    {sig.status}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-slate-900">{sig.title}</h3>
                <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                  {sig.summary}
                </p>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Related</span>
                    <span className="font-extrabold text-slate-900">{sig.metrics.relatedReportsCount} reports</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Location</span>
                    <span className="font-semibold text-slate-800 truncate block">{sig.location}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Severity</span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.2 rounded border inline-block mt-0.5 ${getSeverityStyle(
                        sig.metrics.severity
                      )}`}
                    >
                      {sig.metrics.severity}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Trend</span>
                    <span className="font-semibold text-slate-800 flex items-center">
                      {sig.metrics.trend === 'Increasing' ? (
                        <TrendingUp className="w-3 h-3 text-rose-500 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 text-emerald-500 mr-1" />
                      )}
                      {sig.metrics.trend}
                    </span>
                  </div>
                </div>

                {/* Evidence Strength Progress Bar (Mandatory Wording: Evidence Strength, NOT truth score) */}
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-slate-700">Evidence Strength</span>
                    <span className="font-extrabold text-indigo-700">{sig.metrics.evidenceStrength}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-500"
                      style={{ width: `${sig.metrics.evidenceStrength}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center space-x-1.5 text-[11px] text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Detected: {sig.metrics.firstDetected}</span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => viewClusterViz(sig.id)}
                    className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors"
                    title="View in Cluster Visualizer"
                  >
                    <Layers className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => viewSignalDetails(sig.id)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-2xs transition-all"
                  >
                    <span>Inspect Signal</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Signal ID & Title</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Reports</th>
                <th className="py-3.5 px-4">Severity</th>
                <th className="py-3.5 px-4">Trend</th>
                <th className="py-3.5 px-4">Evidence Strength</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSignals.map((sig) => (
                <tr key={sig.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-mono font-bold text-indigo-700">{sig.id}</div>
                    <div className="font-bold text-slate-900">{sig.title}</div>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{sig.location}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">{sig.metrics.relatedReportsCount}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded border text-[11px] font-bold ${getSeverityStyle(sig.metrics.severity)}`}>
                      {sig.metrics.severity}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-700">{sig.metrics.trend}</td>
                  <td className="py-3.5 px-4 font-bold text-indigo-700">{sig.metrics.evidenceStrength}%</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] uppercase font-bold ${getStatusStyle(sig.status)}`}>
                      {sig.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => viewSignalDetails(sig.id)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 font-semibold text-xs transition-colors"
                    >
                      Dossier
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
