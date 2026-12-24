import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Submission } from '../../../models/submission.model';
import { SubmissionService } from '../../../services/submission.service';
import { ClientInterviewService } from '../../../services/client-interview.service';

@Component({
  selector: 'app-client-interview-form',
  standalone: false,
  styleUrl: './client-interview-form.component.scss',
  templateUrl: './client-interview-form.component.html',
})
export class ClientInterviewForm implements OnInit {
  eligibleSubmissions: Submission[] = [];

  submissionId: number | null = null;
  clientInterviewerName = '';
  clientInterviewerEmail = '';
  scheduledAt = '';
  durationMinutes: number | null = null;
  meetingLink = '';

  isLoadingSubmissions = false;
  isSaving = false;

  errorMessage = '';

  constructor(
    private readonly submissionService: SubmissionService,
    private readonly interviewService: ClientInterviewService,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadEligibleSubmissions();
  }

  loadEligibleSubmissions(): void {
    if (this.isLoadingSubmissions) return;

    this.isLoadingSubmissions = true;
    this.errorMessage = '';

    this.submissionService.getAllSubmissions().subscribe({
      next: submissions => {
        this.eligibleSubmissions = (submissions ?? []).filter(
          submission =>
            submission.currentStatus === 'CI_PENDING' ||
            submission.currentStatus === 'CI_SCHEDULED'
        );

        this.isLoadingSubmissions = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to load eligible submissions.';
        this.isLoadingSubmissions = false;
        this.cdr.markForCheck();
      }
    });
  }

  createInterview(): void {
    if (this.isSaving) return;

    this.errorMessage = '';

    if (
      !Number.isInteger(this.submissionId) ||
      this.submissionId! <= 0
    ) {
      this.errorMessage = 'Please select a valid submission.';
      return;
    }

    if (this.clientInterviewerName.trim().length > 150) {
      this.errorMessage = 'Interviewer name cannot exceed 150 characters.';
      return;
    }

    if (this.clientInterviewerEmail.trim().length > 255) {
      this.errorMessage = 'Interviewer email cannot exceed 255 characters.';
      return;
    }

    const email = this.clientInterviewerEmail.trim();

    if (
      email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      this.errorMessage = 'Please enter a valid interviewer email address.';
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

    this.interviewService.createInterview({
      submissionId: this.submissionId!,
      clientInterviewerName: this.clientInterviewerName.trim() || null,
      clientInterviewerEmail: email || null,
      scheduledAt: this.scheduledAt || null,
      durationMinutes: this.durationMinutes,
      meetingLink: this.meetingLink.trim() || null
    }).subscribe({
      next: interview => {
        this.isSaving = false;
        this.cdr.markForCheck();
        this.router.navigate(['/client-interviews', interview.id]);
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to create client interview.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  cancel(): void {
    if (this.isSaving) return;
    this.router.navigate(['/client-interviews']);
  }
}
