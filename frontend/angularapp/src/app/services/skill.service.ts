import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError } from 'rxjs';

import { environment } from '../../environments/environment';
import { ApiErrorService } from './api-error.service';
import { Skill } from '../models/skill.model';

@Injectable({
  providedIn: 'root'
})
export class SkillService {

  private readonly apiUrl = `${environment.apiUrl}/skills`;

  constructor(
    private readonly http: HttpClient,
    private readonly apiError: ApiErrorService
  ) {}

  getAllSkills(): Observable<Skill[]> {
    return this.http.get<Skill[]>(this.apiUrl).pipe(
      catchError(error => this.apiError.handleError(error))
    );
  }

  getSkillById(id: number): Observable<Skill> {
    return this.http.get<Skill>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => this.apiError.handleError(error))
    );
  }
}
