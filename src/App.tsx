import React, { useState } from 'react';
import { SignalProvider, useSignal } from './context/SignalContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LandingPage } from './components/LandingPage';
import { AnonymousReportForm } from './components/AnonymousReportForm';
import { UserReportStatus } from './components/UserReportStatus';
import { AdminDashboard } from './components/AdminDashboard';
import { EmergingSignalsList } from './components/EmergingSignalsList';
import { SignalDetailsView } from './components/SignalDetailsView';
import { ReportClusterVisualizer } from './components/ReportClusterVisualizer';
import { VerificationResolutionView } from './components/VerificationResolutionView';
import { AnalyticsView } from './components/AnalyticsView';
import { PrivacySecurityView } from './components/PrivacySecurityView';
import { ReportsArchiveView } from './components/ReportsArchiveView';
import { DemoTourModal } from './components/DemoTourModal';
import { SettingsModal } from './components/SettingsModal';
import { AdminLoginGate } from './components/AdminLoginGate';

const AppContent: React.FC = () => {
  const {
    activeRole,
    activeTab,
    isAuthenticated,
    isAuthModalOpen,
    setIsAuthModalOpen,
    setIsDemoActive,
  } = useSignal();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const renderContent = () => {
    // 1. PUBLIC REPORTER PORTAL (Strictly zero login required)
    if (activeRole === 'reporter') {
      switch (activeTab) {
        case 'submit':
          return <AnonymousReportForm />;
        case 'status':
          return <UserReportStatus />;
        case 'privacy':
          return <PrivacySecurityView />;
        case 'landing':
        default:
          return <LandingPage />;
      }
    }

    // 2. ENTERPRISE ADMIN PORTAL (Authentication Gated)
    if (!isAuthenticated) {
      return <AdminLoginGate />;
    }

    // Authenticated Admin Views
    switch (activeTab) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'signals':
        return <EmergingSignalsList />;
      case 'signal-details':
        return <SignalDetailsView />;
      case 'cluster-viz':
        return <ReportClusterVisualizer />;
      case 'verification':
        return <VerificationResolutionView />;
      case 'resolution':
        return <VerificationResolutionView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'privacy':
        return <PrivacySecurityView />;
      case 'reports-archive':
        return <ReportsArchiveView />;
      case 'settings':
        return <AnalyticsView />;
      case 'submit':
        return <AnonymousReportForm />;
      case 'status':
        return <UserReportStatus />;
      case 'landing':
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Global Navbar */}
      <Navbar
        onOpenDemoModal={() => setIsDemoActive(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      {/* Main App Body */}
      {activeRole === 'admin' && isAuthenticated ? (
        <div className="flex flex-1 overflow-hidden">
          {/* Admin Sidebar */}
          <Sidebar />

          {/* Main Work Area */}
          <main className="flex-1 overflow-y-auto bg-slate-50">
            {renderContent()}
          </main>
        </div>
      ) : (
        /* Unauthenticated Admin Screen OR Public Reporter Portal */
        <main className="flex-1 overflow-y-auto bg-slate-50">
          {renderContent()}
        </main>
      )}

      {/* Modal Login Dialog when triggered from quick actions */}
      {isAuthModalOpen && (
        <AdminLoginGate
          isModal={true}
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
        />
      )}

      {/* Demo Tour Floating Controller */}
      <DemoTourModal />

      {/* Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <SignalProvider>
      <AppContent />
    </SignalProvider>
  );
}
