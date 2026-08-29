import React, { useState } from 'react';
import { useSignal } from '../context/SignalContext';
import { DEMO_ADMIN_USERS } from '../data/mockData';
import { AdminUser } from '../types';
import {
  ShieldCheck,
  Lock,
  KeyRound,
  UserCheck,
  Building2,
  CheckCircle2,
  ArrowRight,
  Eye,
  AlertCircle,
  Sparkles,
  Shield,
  Layers,
  Fingerprint,
} from 'lucide-react';

interface AdminLoginGateProps {
  onSuccess?: () => void;
  isModal?: boolean;
  onClose?: () => void;
}

export const AdminLoginGate: React.FC<AdminLoginGateProps> = ({
  onSuccess,
  isModal = false,
  onClose,
}) => {
  const { loginAdmin, setActiveRole, setActiveTab } = useSignal();
  const [authMode, setAuthMode] = useState<'persona' | 'credentials'>('persona');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pin, setPin] = useState('');
  const [selectedPersona, setSelectedPersona] = useState<AdminUser>(DEMO_ADMIN_USERS[0]);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  const handlePersonaLogin = (persona: AdminUser) => {
    setIsAuthenticating(true);
    setErrorMessage('');
    setTimeout(() => {
      loginAdmin(persona);
      setIsAuthenticating(false);
      if (onSuccess) onSuccess();
      if (onClose) onClose();
    }, 600);
  };

  const handleCustomLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMessage('Please enter an enterprise email address.');
      return;
    }

    setIsAuthenticating(true);
    setErrorMessage('');

    setTimeout(() => {
      const customUser: AdminUser = {
        id: `usr-${Date.now().toString().slice(-4)}`,
        name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || 'Authorized Staff',
        email: email,
        role: 'Verified Safety & Operations Specialist',
        department: 'Operational Risk & Compliance Board',
        clearanceLevel: 'Level 4 - Executive',
        badgeColor: 'bg-indigo-600',
        lastLogin: 'Just now (New Session)',
      };

      loginAdmin(customUser);
      setIsAuthenticating(false);
      if (onSuccess) onSuccess();
      if (onClose) onClose();
    }, 700);
  };

  const content = (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Header Banner */}
      <div className="bg-slate-950 text-white p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                <Lock className="w-3 h-3 mr-1" />
                Role-Based Access Control (RBAC)
              </span>
              <span className="text-slate-500 text-xs">•</span>
              <span className="text-slate-400 text-xs font-mono">TLS 1.3 End-to-End</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Enterprise Admin & Triage Gateway
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
              Authenticate to access AI cluster visualizers, human verification boards, and sensitive cross-report intelligence dossiers.
            </p>
          </div>

          <div className="flex sm:flex-col items-end justify-between sm:justify-center shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
              <ShieldCheck className="w-6 h-6 text-indigo-400" />
            </div>
          </div>
        </div>

        {/* Dual Architecture Explanation Banner */}
        <div className="mt-6 pt-5 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 flex items-start space-x-2.5">
            <div className="w-5 h-5 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
              <Eye className="w-3 h-3" />
            </div>
            <div>
              <div className="font-semibold text-slate-200">Public Portal (Open & Anonymous)</div>
              <div className="text-slate-400 text-[11px] mt-0.5 leading-relaxed">
                Whistleblowers submit whispers with zero authentication, preserving 100% anonymity.
              </div>
            </div>
          </div>

          <div className="bg-indigo-950/40 p-3 rounded-xl border border-indigo-900/60 flex items-start space-x-2.5">
            <div className="w-5 h-5 rounded bg-indigo-500/20 text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
              <KeyRound className="w-3 h-3" />
            </div>
            <div>
              <div className="font-semibold text-indigo-200">Admin Portal (Authenticated)</div>
              <div className="text-indigo-300/80 text-[11px] mt-0.5 leading-relaxed">
                Only verified officers with credentials can examine aggregate trends & verify facts.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Form Body */}
      <div className="p-6 sm:p-8">
        {/* Toggle Mode */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setAuthMode('persona')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                authMode === 'persona'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>1-Click Preset Personas</span>
              </span>
            </button>

            <button
              onClick={() => setAuthMode('credentials')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                authMode === 'credentials'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="flex items-center space-x-1.5">
                <KeyRound className="w-3.5 h-3.5" />
                <span>Custom Enterprise Login</span>
              </span>
            </button>
          </div>

          <span className="text-[11px] text-slate-500 hidden md:block">
            Select a verified staff profile or sign in
          </span>
        </div>

        {errorMessage && (
          <div className="mb-6 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Tab 1: 1-Click Role Personas */}
        {authMode === 'persona' ? (
          <div className="space-y-4">
            <p className="text-xs font-semibold text-slate-700">
              Select an authorized personnel profile to access the intelligence console:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {DEMO_ADMIN_USERS.map((persona) => {
                const isSelected = selectedPersona.id === persona.id;
                return (
                  <div
                    key={persona.id}
                    onClick={() => setSelectedPersona(persona)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50/40 shadow-xs ring-1 ring-indigo-500/20'
                        : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-xl ${persona.badgeColor} text-white flex items-center justify-center font-bold text-sm shadow-2xs`}>
                            {persona.name.split(' ').map((n) => n[0]).join('')}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-slate-900">{persona.name}</h4>
                            <p className="text-[11px] text-slate-500 font-mono">{persona.email}</p>
                          </div>
                        </div>

                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                          {persona.clearanceLevel}
                        </span>
                      </div>

                      <div className="mt-2 space-y-1 text-xs">
                        <div className="font-semibold text-slate-800">{persona.role}</div>
                        <div className="text-slate-500 text-[11px] flex items-center space-x-1">
                          <Building2 className="w-3 h-3 text-slate-400" />
                          <span>{persona.department}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">Last Active: {persona.lastLogin}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePersonaLogin(persona);
                        }}
                        disabled={isAuthenticating}
                        className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold shadow-2xs flex items-center space-x-1.5 transition-colors disabled:opacity-50"
                      >
                        {isAuthenticating && selectedPersona.id === persona.id ? (
                          <span>Verifying...</span>
                        ) : (
                          <>
                            <span>Sign In</span>
                            <ArrowRight className="w-3 h-3" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center space-x-2 text-xs text-slate-500">
                <Shield className="w-4 h-4 text-emerald-600" />
                <span>Active 2FA & Role Clearance Verification Enforced</span>
              </div>

              <button
                type="button"
                onClick={() => handlePersonaLogin(selectedPersona)}
                disabled={isAuthenticating}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
              >
                {isAuthenticating ? (
                  <span>Authenticating Session...</span>
                ) : (
                  <>
                    <span>Enter Portal as {selectedPersona.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Tab 2: Custom Credentials */
          <form onSubmit={handleCustomLogin} className="space-y-4 max-w-lg mx-auto">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Enterprise Email Address
              </label>
              <input
                type="email"
                required
                placeholder="officer.name@whisperwall.internal"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Master Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Security Passcode / PIN
                </label>
                <input
                  type="text"
                  placeholder="2026"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono"
                />
              </div>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-xs">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={twoFactorEnabled}
                  onChange={(e) => setTwoFactorEnabled(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 rounded"
                />
                <span className="text-slate-700 font-medium">Verify hardware token / Authenticator (MFA)</span>
              </label>
              <Fingerprint className="w-4 h-4 text-indigo-600" />
            </div>

            <div className="pt-3 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setEmail('admin@whisperwall.internal');
                  setPassword('demo-pass-2026');
                  setPin('2026');
                }}
                className="text-xs text-indigo-600 hover:text-indigo-700 font-semibold"
              >
                Auto-fill demo credentials
              </button>

              <button
                type="submit"
                disabled={isAuthenticating}
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs flex items-center space-x-2 transition-all disabled:opacity-50"
              >
                {isAuthenticating ? (
                  <span>Verifying Credentials...</span>
                ) : (
                  <>
                    <span>Authenticate Session</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Footer info & switch back to Public Portal */}
        <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="text-slate-500 text-center sm:text-left">
            Need to file an anonymous whistleblower report without logging in?
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveRole('reporter');
              setActiveTab('submit');
              if (onClose) onClose();
            }}
            className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center space-x-1.5 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Switch to Anonymous Public Portal</span>
          </button>
        </div>
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <div className="relative max-w-4xl w-full my-8">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 text-slate-400 hover:text-white bg-slate-800/80 p-2 rounded-full transition-colors"
            title="Close"
          >
            ✕
          </button>
          {content}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] p-4 sm:p-8 flex items-center justify-center">
      {content}
    </div>
  );
};
