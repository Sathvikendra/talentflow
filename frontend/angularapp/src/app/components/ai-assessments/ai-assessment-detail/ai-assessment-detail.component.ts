import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { AiAssessmentService } from '../../../services/ai-assessment.service';
import { AiAssessment } from '../../../models/ai-assessment.model';

@Component({
  selector: 'app-ai-assessment-detail',
  standalone: false,
  templateUrl: './ai-assessment-detail.component.html',
  styleUrl: './ai-assessment-detail.component.scss'
})
export class AiAssessmentDetailComponent implements OnInit {

  assessment: AiAssessment | null = null;

  assessmentId: number | null = null;

  isLoading = false;
  errorMessage = '';

  constructor(
    private aiAssessmentService: AiAssessmentService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid assessment ID.';
      return;
    }

    this.assessmentId = id;
    this.loadAssessment();
  }

  loadAssessment(): void {
    if (this.assessmentId === null) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.aiAssessmentService
      .getAssessmentById(this.assessmentId)
      .subscribe({
        next: (data) => {
          this.assessment = data;
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.errorMessage = 'Unable to load assessment details.';
          this.isLoading = false;
          this.cdr.markForCheck();
        }
      });
  }

  retryLoad(): void {
    this.loadAssessment();
  }
}