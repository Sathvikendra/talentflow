import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../environments/environment.development';

import { ResumeDocument }
from '../models/resume-document.model';

@Injectable({
  providedIn: 'root'
})
export class ResumeService {

  private http = inject(HttpClient);

  private apiUrl =
    `${environment.apiUrl}/resumes`;

  getAllResumes():
  Observable<ResumeDocument[]> {

    return this.http.get<
      ResumeDocument[]
    >(this.apiUrl);

  }

}