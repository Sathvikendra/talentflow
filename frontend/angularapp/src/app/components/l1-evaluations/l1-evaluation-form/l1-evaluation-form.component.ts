import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { L1EvaluationService } from '../../../services/l1-evaluation.service';

@Component({
  selector: 'app-l1-evaluation-form',
  standalone: false,
  styleUrl: './l1-evaluation-form.component.scss',
  templateUrl: './l1-evaluation-form.component.html',
})
export class L1EvaluationForm {
  submissionId: number | null = null;
  interviewerId: number | null = null;

  scheduledAt = '';
  durationMinutes: number | null = null;
  meetingLink = '';

  isSaving = false;
  errorMessage = '';

  constructor(
    private readonly evaluationService: L1EvaluationService,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef
  ) {}

  createEvaluation(): void {
    if (this.isSaving) {
      return;
    }

    this.errorMessage = '';

    if (
      !Number.isInteger(this.submissionId) ||
      this.submissionId! <= 0 ||
      !Number.isInteger(this.interviewerId) ||
      this.interviewerId! <= 0
    ) {
      this.errorMessage = 'Enter valid submission and interviewer IDs.';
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

    this.evaluationService.createEvaluation({
      submissionId: this.submissionId!,
      interviewerId: this.interviewerId!,
      scheduledAt: this.scheduledAt || null,
      durationMinutes: this.durationMinutes,
      meetingLink: this.meetingLink.trim() || null
    }).subscribe({
      next: evaluation => {
        this.isSaving = false;
        this.cdr.markForCheck();
        this.router.navigate(['/l1-evaluations', evaluation.id]);
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to create L1 evaluation.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  cancel(): void {
    if (this.isSaving) {
      return;
    }

    this.router.navigate(['/l1-evaluations']);
  }
}
