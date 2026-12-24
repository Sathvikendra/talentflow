import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError } from 'rxjs';

import { environment } from '../../environments/environment';
import { ApiErrorService } from './api-error.service';

import {
  Candidate,
  CreateCandidateRequest
} from '../models/candidate.model';

@Injectable({
  providedIn: 'root'
})
export class CandidateService {

  private readonly apiUrl = `${environment.apiUrl}/candidates`;

  constructor(
    private readonly http: HttpClient,
    private readonly apiError: ApiErrorService
  ) {}

  getAllCandidates(): Observable<Candidate[]> {
    return this.http.get<Candidate[]>(this.apiUrl).pipe(
      catchError(error => this.apiError.handleError(error))
    );
  }

  getCandidateById(id: number): Observable<Candidate> {
    return this.http.get<Candidate>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => this.apiError.handleError(error))
    );
  }

  createCandidate(
    request: CreateCandidateRequest
  ): Observable<Candidate> {
    return this.http.post<Candidate>(this.apiUrl, request).pipe(
      catchError(error => this.apiError.handleError(error))
    );
  }

  deleteCandidate(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => this.apiError.handleError(error))
    );
  }
}
