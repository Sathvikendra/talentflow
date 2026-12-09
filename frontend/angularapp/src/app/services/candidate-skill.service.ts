import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment.development';
import { CandidateSkill } from '../models/candidate-skill.model';

@Injectable({
  providedIn: 'root'
})
export class CandidateSkillService {

  private http = inject(HttpClient);

  private apiUrl =
    `${environment.apiUrl}/candidate-skills`;

  getAllCandidateSkills():
  Observable<CandidateSkill[]> {

    return this.http.get<CandidateSkill[]>(
      this.apiUrl
    );
  }
}