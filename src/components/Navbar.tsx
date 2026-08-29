import React, { useState } from 'react';
import { useSignal } from '../context/SignalContext';
import {
  ShieldAlert,
  Radio,
  FilePlus,
  Search,
  LayoutDashboard,
  ShieldCheck,
  Play,
  RotateCcw,
  Sparkles,
  ChevronRight,
  Eye,
  UserCheck,
  Layers,
  Lock,
  LogOut,
  Sliders,
} from 'lucide-react';

interface NavbarProps {
  onOpenDemoModal?: () => void;
  onOpenSettings?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemoModal, onOpenSettings }) => {
  const {
    activeTab,
    setActiveTab,
    activeRole,
    setActiveRole,
    signals,
    reports,
    resetData,
    isAuthenticated,
    currentAdmin,
    logoutAdmin,
    setIsAuthModalOpen,
  } = useSignal();

  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const pendingVerificationCount = signals.filter(
    (s) => s.status === 'Requires Verification' || s.status === 'Under Review'
  ).length;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('landing')}>
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-sm ring-1 ring-slate-900/10">
              <Radio className="w-5 h-5 text-indigo-400 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg tracking-tight text-slate-900">WhisperWall</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200/80 uppercase tracking-wider">
                  Signal
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block font-medium">
                AI-Powered Early-Warning & Verification Platform
              </p>
            </div>
          </div>

          {/* Quick Nav / Role Tabs */}
          <div className="hidden md:flex items-center bg-slate-100/90 p-1 rounded-xl border border-slate-200/80">
            <button
              onClick={() => {
                setActiveRole('reporter');
                if (activeTab !== 'submit' && activeTab !== 'status' && activeTab !== 'landing' && activeTab !== 'privacy') {
                  setActiveTab('submit');
                }
              }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeRole === 'reporter'
                  ? 'bg-white text-slate-900 shadow-xs border border-slate-200/60 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Eye className="w-3.5 h-3.5 text-slate-500" />
              <span>Public Reporter Portal</span>
            </button>
            <button
              onClick={() => {
                setActiveRole('admin');
                if (activeTab === 'submit' || activeTab === 'status' || activeTab === 'landing') {
                  setActiveTab('dashboard');
                }
              }}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeRole === 'admin'
                  ? 'bg-indigo-600 text-white shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-200" />
              <span>Enterprise Admin Intelligence</span>
              {!isAuthenticated && (
                <Lock className="w-3 h-3 text-indigo-300 ml-0.5" />
              )}
              {pendingVerificationCount > 0 && isAuthenticated && (
                <span className="ml-1 px-1.5 py-0.2 bg-amber-400 text-slate-950 rounded-full text-[10px] font-bold">
                  {pendingVerificationCount}
                </span>
              )}
            </button>
          </div>

          {/* Action CTAs & Auth Profile */}
          <div className="flex items-center space-x-2.5">
            {/* Hackathon Interactive Demo Button */}
            {onOpenDemoModal && (
              <button
                onClick={onOpenDemoModal}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold shadow-xs transition-all"
                title="Launch the 2-minute Hackathon Judging Presentation Workflow"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden sm:inline">Hackathon Demo Flow</span>
                <span className="sm:hidden">Demo</span>
              </button>
            )}

            {/* If Authenticated Admin -> Show Admin Badge and Logout */}
            {isAuthenticated && currentAdmin ? (
              <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
                <div className="hidden lg:flex items-center space-x-2 bg-slate-100 py-1 px-2.5 rounded-xl border border-slate-200">
                  <div className={`w-6 h-6 rounded-lg ${currentAdmin.badgeColor} text-white flex items-center justify-center text-[10px] font-bold`}>
                    {currentAdmin.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-slate-800 leading-none">{currentAdmin.name}</div>
                    <span className="text-[10px] font-medium text-slate-500">{currentAdmin.clearanceLevel.split('-')[0]}</span>
                  </div>
                </div>

                <button
                  onClick={logoutAdmin}
                  className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition-colors"
                  title="Lock Admin Portal & Sign Out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </div>
            ) : (
              /* If unauthenticated and in reporter mode -> show quick Admin Login CTA */
              activeRole === 'reporter' && (
                <button
                  onClick={() => {
                    setActiveRole('admin');
                    setActiveTab('dashboard');
                  }}
                  className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-all"
                  title="Log in to Enterprise Admin Console"
                >
                  <Lock className="w-3 h-3 text-slate-500" />
                  <span>Admin Sign In</span>
                </button>
              )
            )}

            {/* Quick Submit */}
            <button
              onClick={() => {
                setActiveTab('submit');
                setActiveRole('reporter');
              }}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium shadow-xs transition-all"
            >
              <FilePlus className="w-3.5 h-3.5 text-slate-300" />
              <span className="hidden sm:inline">Submit Whisper</span>
            </button>

            {/* Settings button */}
            {onOpenSettings && (
              <button
                onClick={onOpenSettings}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
                title="AI & Pipeline Parameters"
              >
                <Sliders className="w-4 h-4" />
              </button>
            )}

            {/* Reset data helper */}
            <button
              onClick={() => {
                if (showResetConfirm) {
                  resetData();
                  setShowResetConfirm(false);
                } else {
                  setShowResetConfirm(true);
                  setTimeout(() => setShowResetConfirm(false), 3000);
                }
              }}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
              title={showResetConfirm ? 'Click again to confirm reset' : 'Reset sample data'}
            >
              <RotateCcw className={`w-4 h-4 ${showResetConfirm ? 'text-rose-500 animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Sub-nav for Quick User Links when in Reporter Mode */}
      {activeRole === 'reporter' && (
        <div className="bg-slate-50 border-t border-slate-200/80 px-4 py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setActiveTab('landing')}
                className={`font-medium ${activeTab === 'landing' ? 'text-indigo-600 font-semibold' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Home & How It Works
              </button>
              <span className="text-slate-300">•</span>
              <button
                onClick={() => setActiveTab('submit')}
                className={`font-medium ${activeTab === 'submit' ? 'text-indigo-600 font-semibold' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Submit Anonymous Report
              </button>
              <span className="text-slate-300">•</span>
              <button
                onClick={() => setActiveTab('status')}
                className={`font-medium ${activeTab === 'status' ? 'text-indigo-600 font-semibold' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Check Report Status
              </button>
              <span className="text-slate-300">•</span>
              <button
                onClick={() => setActiveTab('privacy')}
                className={`font-medium ${activeTab === 'privacy' ? 'text-indigo-600 font-semibold' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Privacy & Zero-Knowledge Security
              </button>
            </div>
            <div className="text-[11px] text-slate-500 hidden sm:flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
              <span>Encrypted Anonymous Ingestion Live (Zero Auth Required)</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
