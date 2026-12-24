import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  ChangeDetectorRef
} from '@angular/core';

import { AiAssessmentService } from '../../../services/ai-assessment.service';
import { AiAssessment } from '../../../models/ai-assessment.model';

@Component({
  selector: 'app-assessment-history',
  standalone: false,
  styleUrl: './assessment-history.component.scss',
  templateUrl: './assessment-history.component.html'
})
export class AssessmentHistory implements OnChanges {

  @Input({ required: true }) submissionId!: number;

  history: AiAssessment[] = [];

  isLoading = false;
  errorMessage = '';

  constructor(
    private aiAssessmentService: AiAssessmentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['submissionId'] && this.submissionId > 0) {
      this.loadHistory();
    }
  }

  loadHistory(): void {
    if (!Number.isInteger(this.submissionId) || this.submissionId <= 0) {
      this.errorMessage = 'Invalid submission ID.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.aiAssessmentService
      .getAssessmentsBySubmissionId(this.submissionId)
      .subscribe({
        next: (data) => {
          this.history = data ?? [];
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorMessage = 'Unable to load assessment history.';
          this.isLoading = false;
          this.cdr.markForCheck();
        }
      });
  }

  retryLoad(): void {
    this.loadHistory();
  }
}