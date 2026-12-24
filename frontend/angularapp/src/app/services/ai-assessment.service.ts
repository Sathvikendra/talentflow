import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  AiAssessment,
  AIAssessmentStatus,
  CreateAiAssessmentRequest,
  CompleteAiAssessmentRequest,
  FailAiAssessmentRequest
} from '../models/ai-assessment.model';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AiAssessmentService {

  private readonly apiUrl =
    `${environment.apiUrl}/ai-assessments`;

  constructor(private http: HttpClient) {}

  createAssessment(
    request: CreateAiAssessmentRequest
  ): Observable<AiAssessment> {
    return this.http.post<AiAssessment>(
      this.apiUrl,
      request
    );
  }

  getAllAssessments(
    status?: AIAssessmentStatus
  ): Observable<AiAssessment[]> {

    let params = new HttpParams();

    if (status) {
      params = params.set('status', status);
    }

    return this.http.get<AiAssessment[]>(
      this.apiUrl,
      { params }
    );
  }

  getAssessmentById(
    id: number
  ): Observable<AiAssessment> {
    return this.http.get<AiAssessment>(
      `${this.apiUrl}/${id}`
    );
  }

  getAssessmentsBySubmissionId(
    submissionId: number
  ): Observable<AiAssessment[]> {
    return this.http.get<AiAssessment[]>(
      `${this.apiUrl}/submission/${submissionId}`
    );
  }

  completeAssessment(
    id: number,
    request: CompleteAiAssessmentRequest
  ): Observable<AiAssessment> {
    return this.http.patch<AiAssessment>(
      `${this.apiUrl}/${id}/complete`,
      request
    );
  }

  failAssessment(
    id: number,
    request: FailAiAssessmentRequest
  ): Observable<AiAssessment> {
    return this.http.patch<AiAssessment>(
      `${this.apiUrl}/${id}/fail`,
      request
    );
  }
}