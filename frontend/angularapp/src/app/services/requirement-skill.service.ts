import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError } from 'rxjs';

import { environment } from '../../environments/environment';
import { ApiErrorService } from './api-error.service';

import {
  RequirementSkill,
  CreateRequirementSkillRequest
} from '../models/requirement-skill.model';

@Injectable({
  providedIn: 'root'
})
export class RequirementSkillService {

  private readonly apiUrl =
    `${environment.apiUrl}/requirement-skills`;

  constructor(
    private readonly http: HttpClient,
    private readonly apiError: ApiErrorService
  ) {}

  getAllRequirementSkills(): Observable<RequirementSkill[]> {
    return this.http.get<RequirementSkill[]>(this.apiUrl).pipe(
      catchError(error => this.apiError.handleError(error))
    );
  }

  createRequirementSkill(
    request: CreateRequirementSkillRequest
  ): Observable<RequirementSkill> {
    return this.http.post<RequirementSkill>(this.apiUrl, request).pipe(
      catchError(error => this.apiError.handleError(error))
    );
  }
}
