import React, { useState } from 'react';
import { useSignal } from '../context/SignalContext';
import {
  FileText,
  Search,
  Filter,
  Lock,
  Layers,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Shield,
} from 'lucide-react';
import { ReportCategory, ReportSeverity, ReportStatus } from '../types';

export const ReportsArchiveView: React.FC = () => {
  const { reports, viewClusterViz, viewSignalDetails, setSelectedReportRef, setActiveTab } = useSignal();

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<string>('All');
  const [sevFilter, setSevFilter] = useState<string>('All');

  const filtered = reports.filter((r) => {
    const matchSearch =
      r.description.toLowerCase().includes(search.toLowerCase()) ||
      r.id.toLowerCase().includes(search.toLowerCase()) ||
      r.location.toLowerCase().includes(search.toLowerCase());

    const matchCat = catFilter === 'All' || r.category === catFilter;
    const matchSev = sevFilter === 'All' || r.severity === sevFilter;
    return matchSearch && matchCat && matchSev;
  });

  const getSeverityBadge = (sev: ReportSeverity) => {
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
    <div className="p-6 sm:p-8 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md border border-indigo-200">
            Ingestion Data Store
          </span>
          <span className="text-xs text-slate-400">• Cryptographically Masked Whispers</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
          Anonymous Reports Archive
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          All {reports.length} ingested submissions. Personal data, IP addresses, and identifying metadata are permanently stripped.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search reports by reference ID, excerpt, or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 font-medium"
        >
          <option value="All">All Categories</option>
          <option value="Water & Sanitation">Water & Sanitation</option>
          <option value="Food & Hygiene">Food & Hygiene</option>
          <option value="Transportation">Transportation</option>
          <option value="Infrastructure">Infrastructure</option>
          <option value="Safety">Safety</option>
        </select>

        <select
          value={sevFilter}
          onChange={(e) => setSevFilter(e.target.value)}
          className="px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white text-slate-900 font-medium"
        >
          <option value="All">All Severities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
            <tr>
              <th className="py-3.5 px-4">Ref ID</th>
              <th className="py-3.5 px-4">Category & Location</th>
              <th className="py-3.5 px-4">Report Excerpt</th>
              <th className="py-3.5 px-4">Severity</th>
              <th className="py-3.5 px-4">Associated Cluster</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((rep) => (
              <tr key={rep.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3.5 px-4">
                  <span className="font-mono font-bold text-slate-900">{rep.id}</span>
                  <div className="text-[10px] text-slate-400 font-mono">
                    {rep.anonymityHash.slice(0, 10)}...
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <div className="font-semibold text-slate-800">{rep.category}</div>
                  <div className="text-slate-500 text-[11px]">{rep.location}</div>
                </td>
                <td className="py-3.5 px-4 max-w-xs">
                  <p className="line-clamp-2 text-slate-700 leading-relaxed italic">
                    "{rep.description}"
                  </p>
                </td>
                <td className="py-3.5 px-4">
                  <span className={`px-2 py-0.5 rounded border text-[11px] font-bold ${getSeverityBadge(rep.severity)}`}>
                    {rep.severity}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  {rep.signalId ? (
                    <button
                      onClick={() => viewSignalDetails(rep.signalId!)}
                      className="font-mono font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-2 py-0.5 rounded border border-indigo-200 transition-colors"
                    >
                      {rep.signalId}
                    </button>
                  ) : (
                    <span className="text-slate-400 italic">Unclustered</span>
                  )}
                </td>
                <td className="py-3.5 px-4">
                  <span className="text-slate-700 font-semibold">{rep.status}</span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => {
                      setSelectedReportRef(rep.id);
                      setActiveTab('status');
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-[11px] font-semibold transition-colors"
                  >
                    Track
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
