export interface DashboardOverview {
  candidates: CandidateMetrics;
  requirements: RequirementMetrics;
  submissions: SubmissionMetrics;
  clients: ClientMetrics;
}

export interface CandidateMetrics {
  total: number;
  active: number;
  inactive: number;
  withdrawn: number;
}

export interface RequirementMetrics {
  total: number;
  open: number;
  filled: number;
  closed: number;
  totalPositions: number;
}

export interface SubmissionMetrics {
  total: number;
  assigned: number;
  unassigned: number;
}

export interface ClientMetrics {
  total: number;
  active: number;
  inactive: number;
}

export type SubmissionStatus =
  | 'PROFILE_RECEIVED'
  | 'L1_PENDING'
  | 'L1_SCHEDULED'
  | 'L1_CLEARED'
  | 'L1_REJECTED'
  | 'CI_PENDING'
  | 'CI_SCHEDULED'
  | 'CI_ACCEPTED'
  | 'CI_REJECTED'
  | 'WITHDRAWN';

export interface SubmissionStatusSummary {
  total: number;
  statusCounts: Record<SubmissionStatus, number>;
}

export interface L1Summary {
  total: number;
  cleared: number;
  rejected: number;
  pending: number;
  upcoming: number;
}

export interface ClientInterviewSummary {
  total: number;
  accepted: number;
  rejected: number;
  pending: number;
  upcoming: number;
}

export interface RecentActivity {
  activityType: string;
  submissionId: number;
  description: string;
  performedBy: string;
  timestamp: string;
}

export interface RecentActivityResponse {
  activities: RecentActivity[];
}
