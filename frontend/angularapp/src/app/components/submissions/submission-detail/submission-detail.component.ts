import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Submission, SubmissionStatus } from '../../../models/submission.model';
import { ActivatedRoute, Router } from '@angular/router';
import { SubmissionService } from '../../../services/submission.service';

@Component({
  selector: 'app-submission-detail',
  standalone: false,
  styleUrl: './submission-detail.component.scss',
  templateUrl: './submission-detail.component.html',
})
export class SubmissionDetail implements OnInit {

  submission: Submission | null = null;

  isLoading = false;
  errorMessage = '';
  showTransitionDialog = false;
  historyRefreshKey = 0;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly submissionService: SubmissionService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadSubmission();
  }

  loadSubmission(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid submission ID.';
      this.cdr.markForCheck();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.submissionService.getSubmissionById(id).subscribe({
      next: (data: Submission) => {
        this.submission = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        this.errorMessage =
          error.message || 'Unable to load submission.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  openTransitionDialog(): void {
    this.showTransitionDialog = true;
  }

  closeTransitionDialog(): void {
    this.showTransitionDialog = false;
  }

  onStatusUpdated(): void {
    this.showTransitionDialog = false;
    this.historyRefreshKey++;
    this.loadSubmission();
  }

  getStatusLabel(status: SubmissionStatus): string {
    return status.replace(/_/g, ' ');
  }

  goBack(): void {
    this.router.navigate(['/submissions']);
  }
}
