export interface ResumeDocument {
  id: number;
  candidateId: number;
  candidateName: string;
  originalFileName: string;
  storedFileName: string;
  contentType: string;
  fileSizeBytes: number;
  parsingStatus: string;
  uploadedAt: string | null;
}

export interface ResumeUploadRequest {
  candidateId: number;
  uploadedBy: number;
  file: File;
}
