export type AIAssessmentStatus = 'PENDING' | 'COMPLETED' | 'FAILED';

export interface AiAssessment {
  id: number;
  submissionId: number;
  resumeDocumentId: number | null;
  modelName: string | null;
  promptVersion: string | null;
  assessmentStatus: AIAssessmentStatus;

  matchedSkills: unknown | null;
  missingSkills: unknown | null;
  evidence: unknown | null;
  interviewQuestions: unknown | null;
  summary: string | null;
  rawResponse: unknown | null;
  errorMessage: string | null;

  createdAt: string;
  completedAt: string | null;
}

export interface CreateAiAssessmentRequest {
  submissionId: number;
  resumeDocumentId?: number | null;
  modelName?: string | null;
  promptVersion?: string | null;
}

export interface CompleteAiAssessmentRequest {
  matchedSkills?: unknown | null;
  missingSkills?: unknown | null;
  evidence?: unknown | null;
  interviewQuestions?: unknown | null;
  summary?: string | null;
  rawResponse?: unknown | null;
}

export interface FailAiAssessmentRequest {
  errorMessage: string;
}