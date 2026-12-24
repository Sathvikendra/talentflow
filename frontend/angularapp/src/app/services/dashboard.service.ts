import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  DashboardOverview,
  SubmissionStatusSummary,
  L1Summary,
  ClientInterviewSummary,
  RecentActivityResponse,
  SubmissionStatus
} from '../models/dashboard.model';

import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private readonly apiUrl = `${environment.apiUrl}/dashboard`;

  constructor(private http: HttpClient) {}

  getOverview(): Observable<DashboardOverview> {
    return this.http.get<DashboardOverview>(
      `${this.apiUrl}/overview`
    );
  }

  getSubmissionStatusSummary(): Observable<SubmissionStatusSummary> {
    return this.http.get<SubmissionStatusSummary>(
      `${this.apiUrl}/submissions/status`
    );
  }

  getL1Summary(): Observable<L1Summary> {
    return this.http.get<L1Summary>(
      `${this.apiUrl}/l1-summary`
    );
  }

  getClientInterviewSummary(): Observable<ClientInterviewSummary> {
    return this.http.get<ClientInterviewSummary>(
      `${this.apiUrl}/interview-summary`
    );
  }

  getRecentActivity(): Observable<RecentActivityResponse> {
    return this.http.get<RecentActivityResponse>(
      `${this.apiUrl}/recent-activity`
    );
  }
}
