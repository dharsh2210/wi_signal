import React, { useState } from 'react';
import { Sliders, Shield, Zap, Bell, Check, Database, RefreshCw } from 'lucide-react';
import { useSignal } from '../context/SignalContext';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { resetDemo } = useSignal();

  const [simThreshold, setSimThreshold] = useState(0.82);
  const [minReportsForSignal, setMinReportsForSignal] = useState(3);
  const [anomalyDetection, setAnomalyDetection] = useState(true);
  const [autoDeduplication, setAutoDeduplication] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-6 animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <Sliders className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base font-bold text-slate-900">AI Clustering & Privacy Parameters</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div>
            <div className="flex items-center justify-between font-bold text-slate-800 uppercase tracking-wider mb-1">
              <span>Semantic Similarity Threshold</span>
              <span className="font-mono text-indigo-600">{simThreshold}</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="0.95"
              step="0.01"
              value={simThreshold}
              onChange={(e) => setSimThreshold(parseFloat(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <span className="text-[11px] text-slate-500">
              Minimum cosine similarity between report embeddings required for automatic clustering.
            </span>
          </div>

          <div>
            <label className="block font-bold text-slate-800 uppercase tracking-wider mb-1">
              Min Whispers to Spawn Emerging Signal
            </label>
            <input
              type="number"
              min="2"
              max="10"
              value={minReportsForSignal}
              onChange={(e) => setMinReportsForSignal(parseInt(e.target.value))}
              className="w-full p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 font-semibold"
            />
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={anomalyDetection}
                onChange={(e) => setAnomalyDetection(e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded"
              />
              <span className="font-semibold text-slate-800">
                Enable NLP Outlier & Astroturf Anomaly Filter
              </span>
            </label>

            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={autoDeduplication}
                onChange={(e) => setAutoDeduplication(e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded"
              />
              <span className="font-semibold text-slate-800">
                Automatic Exact Duplicate Report Compression
              </span>
            </label>
          </div>

          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                resetDemo();
                onClose();
              }}
              className="flex items-center space-x-1 text-slate-500 hover:text-slate-700 text-xs font-semibold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset State to Default</span>
            </button>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-xs flex items-center space-x-1"
              >
                {savedSuccess ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Saved!</span>
                  </>
                ) : (
                  <span>Save Configuration</span>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
