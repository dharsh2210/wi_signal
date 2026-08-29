export type ReportCategory =
  | 'Infrastructure'
  | 'Safety'
  | 'Food & Hygiene'
  | 'Water & Sanitation'
  | 'Transportation'
  | 'Harassment / Conduct'
  | 'Academic'
  | 'Workplace'
  | 'Other';

export type ReportSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export type ReportStatus =
  | 'Submitted'
  | 'Analyzed'
  | 'Signal Detected'
  | 'Under Verification'
  | 'Resolved'
  | 'Dismissed';

export type SignalStatus =
  | 'Requires Verification'
  | 'Under Review'
  | 'Investigation Initiated'
  | 'Verified'
  | 'Action Taken'
  | 'Resolved'
  | 'Dismissed'
  | 'Duplicate';

export type SignalTrend = 'Increasing' | 'Stable' | 'Decreasing' | 'Spike';

export interface AnonymousReport {
  id: string; // WW-2026-XXXXX
  description: string;
  category: ReportCategory;
  location: string;
  timestamp: string; // ISO or formatted
  severity: ReportSeverity;
  attachmentName?: string;
  status: ReportStatus;
  signalId?: string; // Associated signal if clustered
  semanticSimilarityScore?: number; // e.g. 0.94
  isSpamOrDuplicate?: boolean;
  duplicateOf?: string;
  anonymityHash: string; // Cryptographic zero-knowledge hash
}

export interface ClusterNode {
  id: string;
  label: string;
  reportRef: string;
  excerpt: string;
  similarity: number;
  location: string;
  timeAgo: string;
  sentiment: 'Negative' | 'Urgent' | 'Informational';
}

export interface SignalMetric {
  relatedReportsCount: number;
  firstDetected: string;
  latestReport: string;
  severity: ReportSeverity;
  trend: SignalTrend;
  evidenceStrength: number; // 0 - 100 percentage (NOT truth score)
  semanticSimilarity: 'Low' | 'Moderate' | 'High' | 'Very High';
  temporalCorrelation: 'Weak' | 'Moderate' | 'Strong' | 'Very Strong';
  locationCorrelation: 'Weak' | 'Moderate' | 'Strong' | 'Very Strong';
  duplicateReportsRemoved: number;
  anomalousReportsFlagged: number;
}

export interface VerificationRecord {
  verifiedAt?: string;
  verifiedByRole?: string;
  verificationNotes?: string;
  evidenceSource?: string;
  actionTaken?: string;
  responsibleDepartment?: string;
  expectedResolutionDate?: string;
  resolutionDate?: string;
  resolutionNotes?: string;
  dismissalReason?: string;
}

export interface EmergingSignal {
  id: string; // e.g. SIG-047
  title: string;
  category: ReportCategory;
  location: string;
  summary: string;
  status: SignalStatus;
  metrics: SignalMetric;
  sampleReports: ClusterNode[];
  verification: VerificationRecord;
  history: {
    timestamp: string;
    stage: SignalStatus;
    note: string;
    actor: string;
  }[];
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  signalId?: string;
  actorRole: string;
  details: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  clearanceLevel: 'Level 3 - Operational' | 'Level 4 - Executive' | 'Level 5 - Top Clearance';
  badgeColor: string;
  lastLogin?: string;
}
