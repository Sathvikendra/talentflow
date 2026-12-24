import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { ResumeDocument } from '../models/resume-document.model';

@Injectable({
  providedIn: 'root'
})
export class ResumeService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/resumes`;

  getAllResumes(): Observable<ResumeDocument[]> {
    return this.http.get<ResumeDocument[]>(this.apiUrl);
  }

  getResumeById(id: number): Observable<ResumeDocument> {
    return this.http.get<ResumeDocument>(`${this.apiUrl}/${id}`);
  }

  uploadResume(
    candidateId: number,
    uploadedBy: number,
    file: File
  ): Observable<ResumeDocument> {

    const formData = new FormData();

    formData.append('candidateId', candidateId.toString());
    formData.append('uploadedBy', uploadedBy.toString());
    formData.append('file', file);

    return this.http.post<ResumeDocument>(
      this.apiUrl,
      formData
    );
  }
}
