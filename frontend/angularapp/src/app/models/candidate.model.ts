export type CandidateStatus = 'ACTIVE' | 'INACTIVE' | 'WITHDRAWN';

export interface CandidateUser {
  id: number;
  username?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
}

export interface Candidate {
  id: number;
  candidateReference: string;
  firstName: string;
  lastName: string | null;
  email: string;
  phone: string | null;
  totalExperienceYears: number | null;
  currentTitle: string | null;
  currentCompany: string | null;
  currentLocation: string | null;
  preferredLocation: string | null;
  noticePeriodDays: number | null;
  profileSummary: string | null;
  status: CandidateStatus;
  createdBy: CandidateUser | null;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface CreateCandidateRequest {
  candidateReference: string;
  firstName: string;
  lastName: string | null;
  email: string;
  phone: string | null;
  totalExperienceYears: number | null;
  currentTitle: string | null;
  currentCompany: string | null;
  currentLocation: string | null;
  preferredLocation: string | null;
  noticePeriodDays: number | null;
  profileSummary: string | null;
  createdBy: number;
}
