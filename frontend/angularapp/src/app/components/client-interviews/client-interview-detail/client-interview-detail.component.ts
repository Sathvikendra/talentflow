import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  ClientInterview,
  ClientInterviewResult
} from '../../../models/client-interview.model';
import { ClientInterviewService } from '../../../services/client-interview.service';

@Component({
  selector: 'app-client-interview-detail',
  standalone: false,
  styleUrl: './client-interview-detail.component.scss',
  templateUrl: './client-interview-detail.component.html',
})
export class ClientInterviewDetail implements OnInit {
  interview: ClientInterview | null = null;
  interviewId: number | null = null;

  isLoading = false;
  isSaving = false;

  errorMessage = '';
  successMessage = '';

  clientInterviewerName = '';
  clientInterviewerEmail = '';
  scheduledAt = '';
  durationMinutes: number | null = null;
  meetingLink = '';
  comments = '';

  conductedAt = '';
  result: ClientInterviewResult = 'ACCEPTED';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly interviewService: ClientInterviewService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid client interview ID.';
      return;
    }

    this.interviewId = id;
    this.loadInterview(id);
  }

  loadInterview(id: number): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.interviewService.getInterviewById(id).subscribe({
      next: interview => {
        this.interview = interview;
        this.populateForm(interview);
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to load client interview.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  private populateForm(interview: ClientInterview): void {
    this.clientInterviewerName = interview.clientInterviewerName ?? '';
    this.clientInterviewerEmail = interview.clientInterviewerEmail ?? '';
    this.scheduledAt = this.toDateTimeLocal(interview.scheduledAt);
    this.durationMinutes = interview.durationMinutes;
    this.meetingLink = interview.meetingLink ?? '';
    this.conductedAt = this.toDateTimeLocal(interview.conductedAt);
    this.comments = interview.comments ?? '';
    this.result = interview.result ?? 'ACCEPTED';
  }

  updateInterview(): void {
    if (this.isSaving) return;

    if (!this.interview || this.interview.result !== null) {
      this.errorMessage = 'Completed interviews cannot be updated.';
      return;
    }

    if (this.clientInterviewerName.trim().length > 255) {
      this.errorMessage = 'Interviewer name cannot exceed 255 characters.';
      return;
    }

    if (this.clientInterviewerEmail.trim().length > 255) {
      this.errorMessage = 'Interviewer email cannot exceed 255 characters.';
      return;
    }

    this.isSaving = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.interviewService.updateInterview(this.interview.id, {
      clientInterviewerName: this.clientInterviewerName.trim() || null,
      clientInterviewerEmail: this.clientInterviewerEmail.trim() || null,
      comments: this.comments.trim() || null
    }).subscribe({
      next: interview => {
        this.interview = interview;
        this.populateForm(interview);
        this.successMessage = 'Interview details updated successfully.';
        this.isSaving = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to update interview details.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  scheduleInterview(): void {
    if (this.isSaving) return;

    if (!this.interview || !this.scheduledAt) {
      this.errorMessage = 'Please provide the scheduled date and time.';
      return;
    }

    if (this.interview.result !== null) {
      this.errorMessage = 'Completed interviews cannot be rescheduled.';
      return;
    }

    if (
      this.durationMinutes !== null &&
      (!Number.isInteger(this.durationMinutes) ||
        this.durationMinutes <= 0)
    ) {
      this.errorMessage = 'Duration must be a positive whole number.';
      return;
    }

    if (this.meetingLink.trim().length > 1000) {
      this.errorMessage = 'Meeting link cannot exceed 1000 characters.';
      return;
    }

    this.isSaving = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.interviewService.scheduleInterview(this.interview.id, {
      scheduledAt: this.scheduledAt,
      durationMinutes: this.durationMinutes,
      meetingLink: this.meetingLink.trim() || null
    }).subscribe({
      next: interview => {
        this.interview = interview;
        this.populateForm(interview);
        this.successMessage = 'Interview schedule saved successfully.';
        this.isSaving = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to schedule client interview.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  recordResult(): void {
    if (this.isSaving) return;

    if (!this.interview || !this.conductedAt) {
      this.errorMessage = 'Please provide the conducted date and time.';
      return;
    }

    if (this.interview.result !== null) {
      this.errorMessage = 'A result has already been recorded.';
      return;
    }

    if (!this.interview.scheduledAt) {
      this.errorMessage = 'Schedule the interview before recording its result.';
      return;
    }

    const confirmed = window.confirm(
      `Record the client interview result as ${this.result}? This will also update the submission status.`
    );

    if (!confirmed) return;

    this.isSaving = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.interviewService.recordResult(this.interview.id, {
      result: this.result,
      conductedAt: this.conductedAt,
      comments: this.comments.trim() || null
    }).subscribe({
      next: interview => {
        this.interview = interview;
        this.populateForm(interview);
        this.successMessage =
          'Interview result recorded successfully. The submission status has been updated by the backend.';
        this.isSaving = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to record interview result.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  goBack(): void {
    if (this.isSaving) return;
    this.router.navigate(['/client-interviews']);
  }

  retryLoad(): void {
    if (this.interviewId === null || this.isLoading) {
      return;
    }

    this.loadInterview(this.interviewId);
  }

  private toDateTimeLocal(value: string | null): string {
    return value ? value.substring(0, 16) : '';
  }
}
