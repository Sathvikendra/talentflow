import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { forkJoin } from 'rxjs';

import { DashboardService } from '../../../services/dashboard.service';

import {
  DashboardOverview,
  SubmissionStatus,
  SubmissionStatusSummary as ApiSubmissionStatusSummary,
  L1Summary
} from '../../../models/dashboard.model';

interface DashboardMetric {
  title: string;
  value: number;
  description: string;
  icon: string;
}

interface DashboardSubmissionStatus {
  label: string;
  status: SubmissionStatus;
  count: number;
}

@Component({
  selector: 'app-dashboard-page',
  standalone: false,
  styleUrl: './dashboard-page.component.scss',
  templateUrl: './dashboard-page.component.html',
})
export class DashboardPage implements OnInit {
  readonly pageTitle = 'Dashboard';

  readonly pageDescription =
    'Track talent fulfillment activity and manage your workflow.';

  overview: DashboardOverview | null = null;
  l1Summary: L1Summary | null = null;
  submissionStatusSummary: ApiSubmissionStatusSummary | null = null;

  submissionStatuses: DashboardSubmissionStatus[] = [
    { label: 'Profile Received', status: 'PROFILE_RECEIVED', count: 0 },
    { label: 'L1 Pending', status: 'L1_PENDING', count: 0 },
    { label: 'L1 Scheduled', status: 'L1_SCHEDULED', count: 0 },
    { label: 'L1 Cleared', status: 'L1_CLEARED', count: 0 },
    { label: 'L1 Rejected', status: 'L1_REJECTED', count: 0 },
    { label: 'Client Interview Pending', status: 'CI_PENDING', count: 0 },
    { label: 'Client Interview Scheduled', status: 'CI_SCHEDULED', count: 0 },
    { label: 'Client Accepted', status: 'CI_ACCEPTED', count: 0 },
    { label: 'Client Rejected', status: 'CI_REJECTED', count: 0 },
    { label: 'Withdrawn', status: 'WITHDRAWN', count: 0 }
  ];

  isLoading = true;
  errorMessage = '';

  constructor(private dashboardService: DashboardService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  get metrics(): DashboardMetric[] {
    return [
      {
        title: 'Open Requirements',
        value: this.overview?.requirements.open ?? 0,
        description: 'Requirements currently open',
        icon: '▤'
      },
      {
        title: 'Active Candidates',
        value: this.overview?.candidates.active ?? 0,
        description: 'Active candidates in the system',
        icon: '♙'
      },
      {
        title: 'Total Submissions',
        value: this.overview?.submissions.total ?? 0,
        description: 'Total candidate submissions',
        icon: '⇄'
      },
      {
        title: 'Pending L1 Evaluations',
        value: this.l1Summary?.pending ?? 0,
        description: 'Evaluations awaiting completion',
        icon: '✓'
      }
    ];
  }

  get hasSubmissions(): boolean {
    return this.submissionStatuses.some(item => item.count > 0);
  }

  loadDashboard(): void {
    this.isLoading = true;
    this.errorMessage = '';

    forkJoin({
      overview: this.dashboardService.getOverview(),
      submissionStatus: this.dashboardService.getSubmissionStatusSummary(),
      l1Summary: this.dashboardService.getL1Summary()
    }).subscribe({
      next: ({ overview, submissionStatus, l1Summary }) => {
        this.overview = overview;
        this.l1Summary = l1Summary;
        this.submissionStatusSummary = submissionStatus;
        this.updateSubmissionStatuses(submissionStatus);
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage =
          'Unable to load dashboard data. Please try again.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  get totalSubmissions(): number {
    return this.submissionStatusSummary?.total ?? 0;
  }

  private updateSubmissionStatuses(
    summary: ApiSubmissionStatusSummary
  ): void {
    this.submissionStatuses = this.submissionStatuses.map(item => ({
      ...item,
      count: summary.statusCounts[item.status] ?? 0
    }));
  }

  onCreateRequirement(): void {
    // Connect after verifying the requirements route.
  }

  onViewSubmissions(): void {
    // Connect after verifying the submissions route.
  }
}
