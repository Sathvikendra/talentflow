import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import {
  L1Evaluation,
  L1EvaluationResult
} from '../../../models/l1-evaluation.model';
import { L1EvaluationService } from '../../../services/l1-evaluation.service';

@Component({
  selector: 'app-l1-evaluation-detail',
  standalone: false,
  styleUrl: './l1-evaluation-detail.component.scss',
  templateUrl: './l1-evaluation-detail.component.html',
})
export class L1EvaluationDetail implements OnInit {
  evaluation: L1Evaluation | null = null;

  isLoading = false;
  isSaving = false;

  errorMessage = '';
  successMessage = '';

  scheduledAt = '';
  durationMinutes: number | null = null;
  meetingLink = '';

  conductedAt = '';
  result: L1EvaluationResult = 'CLEARED';
  technicalComments = '';
  overallComments = '';
  recommendation = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly evaluationService: L1EvaluationService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid evaluation ID.';
      return;
    }

    this.loadEvaluation(id);
  }

  loadEvaluation(id: number): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.evaluationService.getEvaluationById(id).subscribe({
      next: evaluation => {
        this.evaluation = evaluation;

        this.scheduledAt = this.toDateTimeLocal(evaluation.scheduledAt);
        this.durationMinutes = evaluation.durationMinutes;
        this.meetingLink = evaluation.meetingLink ?? '';

        this.conductedAt = this.toDateTimeLocal(evaluation.conductedAt);
        this.result = evaluation.result ?? 'CLEARED';

        this.technicalComments = evaluation.technicalComments ?? '';
        this.overallComments = evaluation.overallComments ?? '';
        this.recommendation = evaluation.recommendation ?? '';

        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to load evaluation.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  scheduleEvaluation(): void {
    if (!this.evaluation || !this.scheduledAt) {
      this.errorMessage = 'Please provide a scheduled date and time.';
      return;
    }

    if (this.evaluation.result !== null) {
      this.errorMessage = 'Completed evaluations cannot be rescheduled.';
      return;
    }

    this.isSaving = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.evaluationService.scheduleEvaluation(this.evaluation.id, {
      scheduledAt: this.scheduledAt,
      durationMinutes: this.durationMinutes,
      meetingLink: this.meetingLink.trim() || null
    }).subscribe({
      next: evaluation => {
        this.evaluation = evaluation;

        this.scheduledAt = this.toDateTimeLocal(evaluation.scheduledAt);
        this.durationMinutes = evaluation.durationMinutes;
        this.meetingLink = evaluation.meetingLink ?? '';

        this.successMessage =
          'Evaluation schedule updated successfully.';

        this.isSaving = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to schedule evaluation.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  recordResult(): void {
    if (!this.evaluation || !this.conductedAt) {
      this.errorMessage = 'Please provide the conducted date and time.';
      return;
    }

    if (this.evaluation.result !== null) {
      this.errorMessage = 'A result has already been recorded.';
      return;
    }

    if (!this.canRecordResult) {
      this.errorMessage =
        'Schedule this evaluation before recording its result.';
      return;
    }

    if (this.recommendation.trim().length > 30) {
      this.errorMessage =
        'Recommendation cannot exceed 30 characters.';
      return;
    }

    const confirmed = window.confirm(
      `Record the L1 result as ${this.result}? This will also update the submission status.`
    );

    if (!confirmed) {
      return;
    }

    this.isSaving = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.evaluationService.recordResult(this.evaluation.id, {
      result: this.result,
      conductedAt: this.conductedAt,
      technicalComments: this.technicalComments.trim() || null,
      overallComments: this.overallComments.trim() || null,
      recommendation: this.recommendation.trim() || null
    }).subscribe({
      next: evaluation => {
        this.evaluation = evaluation;

        this.scheduledAt = this.toDateTimeLocal(evaluation.scheduledAt);
        this.durationMinutes = evaluation.durationMinutes;
        this.meetingLink = evaluation.meetingLink ?? '';

        this.conductedAt = this.toDateTimeLocal(evaluation.conductedAt);
        this.result = evaluation.result ?? 'CLEARED';

        this.technicalComments = evaluation.technicalComments ?? '';
        this.overallComments = evaluation.overallComments ?? '';
        this.recommendation = evaluation.recommendation ?? '';

        this.successMessage =
          'Result recorded successfully. The submission status has been updated by the backend.';

        this.isSaving = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to record evaluation result.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  get canRecordResult(): boolean {
    return (
      this.evaluation !== null &&
      this.evaluation.result === null &&
      this.evaluation.scheduledAt !== null
    );
  }

  goBack(): void {
    this.router.navigate(['/l1-evaluations']);
  }

  private toDateTimeLocal(value: string | null): string {
    return value ? value.substring(0, 16) : '';
  }
}
