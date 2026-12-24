import { Component, EventEmitter, Input, Output, ChangeDetectorRef } from '@angular/core';
import {
  Submission,
  SubmissionStatus,
  UpdateSubmissionStatusRequest
} from '../../../models/submission.model';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { SubmissionService } from '../../../services/submission.service';

@Component({
  selector: 'app-submission-transition-dialog',
  standalone: false,
  styleUrl: './submission-transition-dialog.component.scss',
  templateUrl: './submission-transition-dialog.component.html',
})
export class SubmissionTransitionDialog {
  @Input() submission!: Submission;

  @Output() closed = new EventEmitter<void>();
  @Output() statusUpdated = new EventEmitter<void>();

  transitionForm: FormGroup;

  isSubmitting = false;
  errorMessage = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly submissionService: SubmissionService,
    private readonly cdr: ChangeDetectorRef
  ) {
    this.transitionForm = this.fb.group({
      status: ['', Validators.required],
      reason: ['', [
        Validators.required,
        this.nonWhitespaceValidator,
        Validators.maxLength(500)
      ]],
      comments: ['', Validators.maxLength(2000)]
    });
  }

  private readonly nonWhitespaceValidator = (
    control: AbstractControl
  ): ValidationErrors | null =>
    control.value?.trim()
      ? null
      : { whitespace: true };

  get availableStatuses(): SubmissionStatus[] {
    if (!this.submission) {
      return [];
    }

    const transitions: Record<SubmissionStatus, SubmissionStatus[]> = {
      PROFILE_RECEIVED: ['L1_PENDING', 'WITHDRAWN'],
      L1_PENDING: ['L1_SCHEDULED', 'WITHDRAWN'],
      L1_SCHEDULED: ['L1_CLEARED', 'L1_REJECTED', 'WITHDRAWN'],
      L1_CLEARED: ['CI_PENDING', 'WITHDRAWN'],
      L1_REJECTED: [],
      CI_PENDING: ['CI_SCHEDULED', 'WITHDRAWN'],
      CI_SCHEDULED: ['CI_ACCEPTED', 'CI_REJECTED', 'WITHDRAWN'],
      CI_ACCEPTED: [],
      CI_REJECTED: [],
      WITHDRAWN: []
    };

    return transitions[this.submission.currentStatus] ?? [];
  }

  submitTransition(): void {
    if (this.isSubmitting) {
      return;
    }

    this.errorMessage = '';

    if (this.transitionForm.invalid) {
      this.transitionForm.markAllAsTouched();
      return;
    }

    if (!this.submission?.id) {
      this.errorMessage = 'Invalid submission.';
      return;
    }

    const formValue = this.transitionForm.getRawValue();

    const request: UpdateSubmissionStatusRequest = {
      status: formValue.status as SubmissionStatus,
      reason: formValue.reason.trim(),
      comments: formValue.comments?.trim() || null
    };

    this.isSubmitting = true;

    this.submissionService
      .changeSubmissionStatus(this.submission.id, request)
      .subscribe({
        next: () => {
          this.isSubmitting = false;
          this.cdr.markForCheck();
          this.statusUpdated.emit();
        },
        error: error => {
          this.errorMessage =
            error?.message || 'Unable to update submission status.';
          this.isSubmitting = false;
          this.cdr.markForCheck();
        }
      });
  }

  cancel(): void {
    this.closed.emit();
  }

  getStatusLabel(status: SubmissionStatus): string {
    return status.replace(/_/g, ' ');
  }
}
