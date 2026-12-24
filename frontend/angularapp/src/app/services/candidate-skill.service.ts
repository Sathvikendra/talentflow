import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError } from 'rxjs';

import { environment } from '../../environments/environment';
import { ApiErrorService } from './api-error.service';

import {
  CandidateSkill,
  CreateCandidateSkillRequest
} from '../models/candidate-skill.model';

@Injectable({
  providedIn: 'root'
})
export class CandidateSkillService {

  private readonly apiUrl = `${environment.apiUrl}/candidate-skills`;

  constructor(
    private readonly http: HttpClient,
    private readonly apiError: ApiErrorService
  ) {}

  getAllCandidateSkills(): Observable<CandidateSkill[]> {
    return this.http.get<CandidateSkill[]>(this.apiUrl).pipe(
      catchError(error => this.apiError.handleError(error))
    );
  }

  createCandidateSkill(
    request: CreateCandidateSkillRequest
  ): Observable<CandidateSkill> {
    return this.http.post<CandidateSkill>(this.apiUrl, request).pipe(
      catchError(error => this.apiError.handleError(error))
    );
  }
}
