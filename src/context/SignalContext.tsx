import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AnonymousReport,
  EmergingSignal,
  AuditLog,
  ReportCategory,
  ReportSeverity,
  SignalStatus,
  VerificationRecord,
  AdminUser,
} from '../types';
import { INITIAL_SIGNALS, INITIAL_REPORTS, INITIAL_AUDIT_LOGS, DEMO_ADMIN_USERS } from '../data/mockData';

interface SignalContextType {
  reports: AnonymousReport[];
  signals: EmergingSignal[];
  auditLogs: AuditLog[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedSignalId: string | null;
  setSelectedSignalId: (id: string | null) => void;
  selectedReportRef: string;
  setSelectedReportRef: (ref: string) => void;
  viewSignalDetails: (signalId: string) => void;
  viewClusterViz: (signalId?: string) => void;
  submitAnonymousReport: (data: {
    description: string;
    category: ReportCategory;
    location: string;
    severity: ReportSeverity;
    attachmentName?: string;
  }) => AnonymousReport;
  verifySignal: (signalId: string, verification: Partial<VerificationRecord>) => void;
  updateSignalStatus: (
    signalId: string,
    status: SignalStatus,
    note: string,
    actorRole?: string,
    additionalData?: Partial<VerificationRecord>
  ) => void;
  resolveSignal: (signalId: string, resolutionNotes: string, department?: string) => void;
  dismissSignal: (signalId: string, reason: string) => void;
  runHackathonDemoStep: (stepNumber?: number) => { title: string; desc: string };
  demoStep: number;
  setDemoStep: (step: number) => void;
  isDemoActive: boolean;
  setIsDemoActive: (active: boolean) => void;
  resetData: () => void;
  resetDemo: () => void;
  isAnalyzing: boolean;
  triggerAIClusterRecalculation: () => void;
  searchFilter: string;
  setSearchFilter: (val: string) => void;
  activeRole: 'reporter' | 'admin';
  setActiveRole: (role: 'reporter' | 'admin') => void;
  userRole: 'reporter' | 'admin';
  isAuthenticated: boolean;
  currentAdmin: AdminUser | null;
  loginAdmin: (user: AdminUser) => void;
  logoutAdmin: () => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
}

const SignalContext = createContext<SignalContextType | undefined>(undefined);

const STORAGE_KEY_SIGNALS = 'ww_signals_v1';
const STORAGE_KEY_REPORTS = 'ww_reports_v1';
const STORAGE_KEY_LOGS = 'ww_logs_v1';
const STORAGE_KEY_AUTH = 'ww_auth_v1';
const STORAGE_KEY_ADMIN_USER = 'ww_admin_user_v1';

export const SignalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [signals, setSignals] = useState<EmergingSignal[]>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY_SIGNALS);
      return cached ? JSON.parse(cached) : INITIAL_SIGNALS;
    } catch {
      return INITIAL_SIGNALS;
    }
  });

  const [reports, setReports] = useState<AnonymousReport[]>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY_REPORTS);
      return cached ? JSON.parse(cached) : INITIAL_REPORTS;
    } catch {
      return INITIAL_REPORTS;
    }
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY_LOGS);
      return cached ? JSON.parse(cached) : INITIAL_AUDIT_LOGS;
    } catch {
      return INITIAL_AUDIT_LOGS;
    }
  });

  const [activeTab, setActiveTab] = useState<string>('landing');
  const [selectedSignalId, setSelectedSignalId] = useState<string | null>('SIG-047');
  const [selectedReportRef, setSelectedReportRef] = useState<string>('WW-2026-04721');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [activeRole, setActiveRole] = useState<'reporter' | 'admin'>('reporter');

  // Authentication State for Enterprise Admin Portal
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY_AUTH);
      return cached ? JSON.parse(cached) : false;
    } catch {
      return false;
    }
  });

  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(() => {
    try {
      const cached = localStorage.getItem(STORAGE_KEY_ADMIN_USER);
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [demoStep, setDemoStep] = useState<number>(1);
  const [isDemoActive, setIsDemoActive] = useState<boolean>(false);

  // Sync authentication state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(isAuthenticated));
    } catch (e) {
      console.warn('Auth sync failed', e);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    try {
      if (currentAdmin) {
        localStorage.setItem(STORAGE_KEY_ADMIN_USER, JSON.stringify(currentAdmin));
      } else {
        localStorage.removeItem(STORAGE_KEY_ADMIN_USER);
      }
    } catch (e) {
      console.warn('Admin user sync failed', e);
    }
  }, [currentAdmin]);

  const loginAdmin = (user: AdminUser) => {
    setCurrentAdmin(user);
    setIsAuthenticated(true);
    setActiveRole('admin');
    if (activeTab === 'landing' || activeTab === 'submit' || activeTab === 'status') {
      setActiveTab('dashboard');
    }
    setIsAuthModalOpen(false);

    // Audit log entry
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'ADMIN_AUTHENTICATION_SUCCESS',
      actorRole: user.role,
      details: `User ${user.name} (${user.email}) successfully authenticated with clearance ${user.clearanceLevel}.`,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const logoutAdmin = () => {
    const prevAdminName = currentAdmin?.name || 'Administrator';
    setIsAuthenticated(false);
    setCurrentAdmin(null);
    setActiveRole('reporter');
    setActiveTab('landing');

    // Audit log entry
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'ADMIN_SESSION_TERMINATED',
      actorRole: 'Security Gate',
      details: `${prevAdminName} signed out. Admin portal locked. Session tokens purged.`,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SIGNALS, JSON.stringify(signals));
    } catch (e) {
      console.warn('Storage sync failed', e);
    }
  }, [signals]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_REPORTS, JSON.stringify(reports));
    } catch (e) {
      console.warn('Storage sync failed', e);
    }
  }, [reports]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LOGS, JSON.stringify(auditLogs));
    } catch (e) {
      console.warn('Storage sync failed', e);
    }
  }, [auditLogs]);

  const viewSignalDetails = (signalId: string) => {
    setSelectedSignalId(signalId);
    setActiveTab('signal-details');
  };

  const viewClusterViz = (signalId?: string) => {
    if (signalId) setSelectedSignalId(signalId);
    setActiveTab('cluster-viz');
  };

  const generateReportId = () => {
    const randomDigits = Math.floor(10000 + Math.random() * 90000);
    return `WW-2026-${randomDigits}`;
  };

  const generateCryptoHash = () => {
    const chars = '0123456789abcdef';
    let str = '0x';
    for (let i = 0; i < 40; i++) {
      str += chars[Math.floor(Math.random() * chars.length)];
    }
    return str;
  };

  const submitAnonymousReport = (data: {
    description: string;
    category: ReportCategory;
    location: string;
    severity: ReportSeverity;
    attachmentName?: string;
  }): AnonymousReport => {
    const newId = generateReportId();
    const hash = generateCryptoHash();

    // Check semantic matching against existing signals
    let matchedSignalId: string | undefined = undefined;
    let similarityScore: number | undefined = undefined;

    const lowerDesc = data.description.toLowerCase();
    const lowerLoc = data.location.toLowerCase();

    // Semantic matching heuristic
    if (
      (data.category === 'Water & Sanitation' || lowerDesc.includes('water') || lowerDesc.includes('smell') || lowerDesc.includes('pipe') || lowerDesc.includes('taste')) &&
      (lowerLoc.includes('b') || lowerDesc.includes('block b') || lowerLoc.includes('block'))
    ) {
      matchedSignalId = 'SIG-047';
      similarityScore = 0.93;
    } else if (
      (data.category === 'Food & Hygiene' || lowerDesc.includes('food') || lowerDesc.includes('canteen') || lowerDesc.includes('lunch') || lowerDesc.includes('stomach') || lowerDesc.includes('hygiene'))
    ) {
      matchedSignalId = 'SIG-042';
      similarityScore = 0.89;
    } else if (
      (data.category === 'Transportation' || lowerDesc.includes('bus') || lowerDesc.includes('shuttle') || lowerDesc.includes('transport') || lowerDesc.includes('delay'))
    ) {
      matchedSignalId = 'SIG-035';
      similarityScore = 0.91;
    }

    const newReport: AnonymousReport = {
      id: newId,
      description: data.description,
      category: data.category,
      location: data.location,
      timestamp: new Date().toISOString(),
      severity: data.severity,
      attachmentName: data.attachmentName,
      status: matchedSignalId ? 'Signal Detected' : 'Analyzed',
      signalId: matchedSignalId,
      semanticSimilarityScore: similarityScore,
      anonymityHash: hash,
    };

    setReports((prev) => [newReport, ...prev]);

    // If matched to a signal, increment related reports and add cluster node
    if (matchedSignalId) {
      setSignals((prev) =>
        prev.map((sig) => {
          if (sig.id === matchedSignalId) {
            const newCount = sig.metrics.relatedReportsCount + 1;
            const newStrength = Math.min(99, sig.metrics.evidenceStrength + 1);
            const newNode = {
              id: `node-${Date.now()}`,
              label: `Report ${String.fromCharCode(65 + (sig.sampleReports.length % 26))}`,
              reportRef: newId,
              excerpt: data.description.length > 90 ? data.description.slice(0, 90) + '...' : data.description,
              similarity: similarityScore || 0.90,
              location: data.location,
              timeAgo: 'Just now',
              sentiment: data.severity === 'Critical' || data.severity === 'High' ? ('Urgent' as const) : ('Negative' as const),
            };

            return {
              ...sig,
              metrics: {
                ...sig.metrics,
                relatedReportsCount: newCount,
                evidenceStrength: newStrength,
                latestReport: 'Just now (Live Incoming)',
                trend: 'Increasing',
              },
              sampleReports: [newNode, ...sig.sampleReports],
              history: [
                {
                  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                  stage: sig.status,
                  note: `New semantically clustered report (${newId}) integrated into signal (Similarity: ${Math.round((similarityScore || 0.9) * 100)}%). Evidence strength updated to ${newStrength}%.`,
                  actor: 'AI Pattern Engine',
                },
                ...sig.history,
              ],
            };
          }
          return sig;
        })
      );

      // Add audit log
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        action: 'SIGNAL_CLUSTER_UPDATED',
        signalId: matchedSignalId,
        actorRole: 'AI Pattern Engine',
        details: `Report ${newId} mapped to ${matchedSignalId}. Zero-knowledge cryptographic hash ${hash.slice(0, 14)}... stored.`,
      };
      setAuditLogs((prev) => [newLog, ...prev]);
    } else {
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        action: 'ANONYMOUS_REPORT_INGESTED',
        actorRole: 'NLP Ingestion Layer',
        details: `Anonymous report ${newId} ingested in category "${data.category}". Privacy barrier verified.`,
      };
      setAuditLogs((prev) => [newLog, ...prev]);
    }

    return newReport;
  };

  const verifySignal = (signalId: string, verification: Partial<VerificationRecord>) => {
    const timestampStr = new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    setSignals((prev) =>
      prev.map((sig) => {
        if (sig.id === signalId) {
          return {
            ...sig,
            status: 'Verified',
            verification: {
              ...sig.verification,
              ...verification,
              verifiedAt: timestampStr,
              verifiedByRole: verification.verifiedByRole || 'Lead Safety & Compliance Officer',
            },
            history: [
              {
                timestamp: timestampStr,
                stage: 'Verified',
                note: `Human verification completed: ${verification.verificationNotes || 'Field inspection confirmed underlying issue.'}`,
                actor: verification.verifiedByRole || 'Human Safety Officer',
              },
              ...sig.history,
            ],
          };
        }
        return sig;
      })
    );

    // Update related reports status
    setReports((prev) =>
      prev.map((rep) =>
        rep.signalId === signalId ? { ...rep, status: 'Under Verification' } : rep
      )
    );

    // Log audit
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'HUMAN_VERIFICATION_RECORDED',
      signalId,
      actorRole: verification.verifiedByRole || 'Lead Safety Officer',
      details: `Signal ${signalId} verified. Action plan initiated: ${verification.actionTaken || 'Remediation dispatched.'}`,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const updateSignalStatus = (
    signalId: string,
    status: SignalStatus,
    note: string,
    actorRole: string = 'Authorized Administrator',
    additionalData?: Partial<VerificationRecord>
  ) => {
    const timestampStr = new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    setSignals((prev) =>
      prev.map((sig) => {
        if (sig.id === signalId) {
          return {
            ...sig,
            status,
            verification: {
              ...sig.verification,
              ...additionalData,
            },
            history: [
              {
                timestamp: timestampStr,
                stage: status,
                note: note || `Status transitioned to ${status}`,
                actor: actorRole,
              },
              ...sig.history,
            ],
          };
        }
        return sig;
      })
    );

    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: `SIGNAL_STATUS_${status.toUpperCase().replace(/\s+/g, '_')}`,
      signalId,
      actorRole,
      details: `Signal ${signalId} changed to ${status}. Note: ${note}`,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const resolveSignal = (signalId: string, resolutionNotes: string, department?: string) => {
    const timestampStr = new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    setSignals((prev) =>
      prev.map((sig) => {
        if (sig.id === signalId) {
          return {
            ...sig,
            status: 'Resolved',
            metrics: {
              ...sig.metrics,
              trend: 'Decreasing',
            },
            verification: {
              ...sig.verification,
              resolutionDate: timestampStr,
              resolutionNotes: resolutionNotes || 'All remediation protocols verified and completed.',
              responsibleDepartment: department || sig.verification.responsibleDepartment,
            },
            history: [
              {
                timestamp: timestampStr,
                stage: 'Resolved',
                note: `Resolution achieved: ${resolutionNotes}`,
                actor: 'Department Lead & Compliance Auditor',
              },
              ...sig.history,
            ],
          };
        }
        return sig;
      })
    );

    // Update reports to Resolved
    setReports((prev) =>
      prev.map((rep) =>
        rep.signalId === signalId ? { ...rep, status: 'Resolved' } : rep
      )
    );

    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      action: 'SIGNAL_RESOLVED',
      signalId,
      actorRole: 'Department Lead',
      details: `Resolution confirmed for ${signalId}. Outcome: ${resolutionNotes}`,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const dismissSignal = (signalId: string, reason: string) => {
    updateSignalStatus(
      signalId,
      'Dismissed',
      `Signal dismissed: ${reason}`,
      'Administrative Review Board',
      { dismissalReason: reason }
    );
  };

  const triggerAIClusterRecalculation = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      const newLog: AuditLog = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString(),
        action: 'AI_CLUSTERING_PASS_COMPLETED',
        actorRole: 'NLP Semantic Engine',
        details: 'Batch semantic vector indexing finished. 0 duplicate anomalies, 6 active clusters refreshed.',
      };
      setAuditLogs((prev) => [newLog, ...prev]);
    }, 1200);
  };

  const resetData = () => {
    setSignals(INITIAL_SIGNALS);
    setReports(INITIAL_REPORTS);
    setAuditLogs(INITIAL_AUDIT_LOGS);
    setSelectedSignalId('SIG-047');
    setSelectedReportRef('WW-2026-04721');
    setDemoStep(1);
    localStorage.removeItem(STORAGE_KEY_SIGNALS);
    localStorage.removeItem(STORAGE_KEY_REPORTS);
    localStorage.removeItem(STORAGE_KEY_LOGS);
  };

  // Hackathon demo runner step handler (10 steps)
  const runHackathonDemoStep = (targetStepNumber?: number) => {
    const stepToRun = targetStepNumber !== undefined ? targetStepNumber : demoStep;
    
    // If step requires admin views, ensure admin login is active for a smooth presentation
    if (stepToRun >= 2) {
      if (!isAuthenticated || !currentAdmin) {
        setCurrentAdmin(DEMO_ADMIN_USERS[0]);
        setIsAuthenticated(true);
      }
      setActiveRole('admin');
    }

    let result = { title: '', desc: '' };

    switch (stepToRun) {
      case 1:
        setActiveRole('reporter');
        setActiveTab('submit');
        submitAnonymousReport({
          description: 'Water has a strange bitter metallic taste on Block B 1st floor water dispenser.',
          category: 'Water & Sanitation',
          location: 'Block B, 1st Floor Lobby',
          severity: 'High',
        });
        submitAnonymousReport({
          description: 'Strong sulfur odor when running taps in Block B mechanical lab sink.',
          category: 'Water & Sanitation',
          location: 'Block B, Mechanical Wing',
          severity: 'High',
        });
        result = {
          title: 'Step 1: Anonymous Reports Ingested',
          desc: 'Simulated 2 new real-time anonymous reports with varying vocabulary ("metallic taste", "sulfur odor") across Block B.',
        };
        break;

      case 2:
        setActiveRole('admin');
        setActiveTab('dashboard');
        result = {
          title: 'Step 2: Admin Command Dashboard',
          desc: 'Aggregated analytics stream and early warning signals overview with priority indicators.',
        };
        break;

      case 3:
        setActiveRole('admin');
        setActiveTab('cluster-viz');
        setSelectedSignalId('SIG-047');
        result = {
          title: 'Step 3: Semantic Clustering Visualized',
          desc: 'NLP vector similarity engine grouped distinct phrasing into Cluster SIG-047 (Water Quality Concern) with 94% semantic affinity.',
        };
        break;

      case 4:
        setActiveRole('admin');
        setActiveTab('signals');
        setSelectedSignalId('SIG-047');
        result = {
          title: 'Step 4: Emerging Signals Stream',
          desc: 'Synthesized signal list showing correlated reports, velocity score, and verification status.',
        };
        break;

      case 5:
        setActiveRole('admin');
        setActiveTab('signal-details');
        setSelectedSignalId('SIG-047');
        result = {
          title: 'Step 5: Signal Dossier & AI Evidence Breakdown',
          desc: 'Examined correlation metrics (91% Evidence Strength, zero truth assumptions, noise reduction).',
        };
        break;

      case 6:
        setActiveRole('admin');
        setActiveTab('signal-details');
        setSelectedSignalId('SIG-047');
        result = {
          title: 'Step 6: AI Evidence Breakdown & Human Protocol',
          desc: 'Verified safety disclaimers and human verification audit checklist.',
        };
        break;

      case 7:
        setActiveRole('admin');
        setActiveTab('verification');
        setSelectedSignalId('SIG-047');
        updateSignalStatus(
          'SIG-047',
          'Under Review',
          'Assigned lead environmental health inspector to verify on-site water quality.',
          'Dr. Evelyn Vance (Chief Safety Officer)'
        );
        result = {
          title: 'Step 7: Dispatched for Human Verification',
          desc: 'Authorized facilities inspector dispatched to test physical water supply.',
        };
        break;

      case 8:
        setActiveRole('admin');
        setActiveTab('verification');
        setSelectedSignalId('SIG-047');
        verifySignal('SIG-047', {
          verificationNotes: 'Physical spectrometer testing showed elevated mineral particulate from valve corrosion in Block B main riser.',
          evidenceSource: 'Physical water sample spectrometer reading & pressure gauge sensor',
          actionTaken: 'Emergency plumbing contractor dispatched. Main intake isolated.',
          responsibleDepartment: 'Campus Facilities & Environmental Health',
          expectedResolutionDate: 'Tomorrow, 5:00 PM',
        });
        result = {
          title: 'Step 8: Field Verification Sign-off Recorded',
          desc: 'Signal #047 status updated to VERIFIED. Repair work order logged.',
        };
        break;

      case 9:
        setActiveRole('admin');
        setActiveTab('verification');
        setSelectedSignalId('SIG-047');
        resolveSignal(
          'SIG-047',
          'Backflow preventer replaced and secondary filtration flushed. Water quality passed 100% laboratory safety standards.',
          'Campus Facilities & Environmental Health'
        );
        result = {
          title: 'Step 9: Resolution Lifecycle Closed',
          desc: 'Signal resolved. Work order signed off with verification evidence attached.',
        };
        break;

      case 10:
        setActiveRole('admin');
        setActiveTab('analytics');
        result = {
          title: 'Step 10: Intelligence Analytics & Closed Loop',
          desc: 'Observed real-time metrics: 38.4% noise reduction, 0 false-action alerts, and complete audit trail.',
        };
        break;

      default:
        setActiveRole('admin');
        setActiveTab('dashboard');
        result = {
          title: 'Dashboard Overview',
          desc: 'Real-time organizational intelligence view.',
        };
        break;
    }

    setDemoStep((prev) => (prev >= 10 ? 1 : prev + 1));
    return result;
  };

  return (
    <SignalContext.Provider
      value={{
        reports,
        signals,
        auditLogs,
        activeTab,
        setActiveTab,
        selectedSignalId,
        setSelectedSignalId,
        selectedReportRef,
        setSelectedReportRef,
        viewSignalDetails,
        viewClusterViz,
        submitAnonymousReport,
        verifySignal,
        updateSignalStatus,
        resolveSignal,
        dismissSignal,
        runHackathonDemoStep,
        demoStep,
        setDemoStep,
        isDemoActive,
        setIsDemoActive,
        resetData,
        resetDemo: resetData,
        isAnalyzing,
        triggerAIClusterRecalculation,
        searchFilter,
        setSearchFilter,
        activeRole,
        setActiveRole,
        userRole: activeRole,
        isAuthenticated,
        currentAdmin,
        loginAdmin,
        logoutAdmin,
        isAuthModalOpen,
        setIsAuthModalOpen,
      }}
    >
      {children}
    </SignalContext.Provider>
  );
};

export const useSignal = () => {
  const context = useContext(SignalContext);
  if (!context) {
    throw new Error('useSignal must be used within a SignalProvider');
  }
  return context;
};
