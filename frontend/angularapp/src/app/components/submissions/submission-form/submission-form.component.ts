
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

import { Candidate } from '../../../models/candidate.model';
import { Requirement } from '../../../models/requirement.model';
import { CreateSubmissionRequest } from '../../../models/submission.model';

import { CandidateService } from '../../../services/candidate.service';
import { RequirementService } from '../../../services/requirement.service';
import { SubmissionService } from '../../../services/submission.service';

@Component({
  selector: 'app-submission-form',
  standalone: false,
  templateUrl: './submission-form.component.html',
  styleUrl: './submission-form.component.scss'
})
export class SubmissionForm implements OnInit {
  candidates: Candidate[] = [];
  requirements: Requirement[] = [];

  candidateId: number | null = null;
  requirementId: number | null = null;
  submissionNotes = '';

  isLoading = false;
  isSaving = false;
  errorMessage = '';

  constructor(
    private readonly candidateService: CandidateService,
    private readonly requirementService: RequirementService,
    private readonly submissionService: SubmissionService,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadFormData();
  }

  loadFormData(): void {
    this.isLoading = true;
    this.errorMessage = '';

    let candidatesLoaded = false;
    let requirementsLoaded = false;

    const finishLoading = (): void => {
      if (candidatesLoaded && requirementsLoaded) {
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    };

    this.candidateService.getAllCandidates().subscribe({
      next: candidates => {
        this.candidates = candidates;
        candidatesLoaded = true;
        finishLoading();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to load candidates.';
        candidatesLoaded = true;
        finishLoading();
      }
    });

    this.requirementService.getAllRequirements().subscribe({
      next: requirements => {
        this.requirements = requirements.filter(
          requirement => requirement.status === 'OPEN'
        );
        requirementsLoaded = true;
        finishLoading();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to load requirements.';
        requirementsLoaded = true;
        finishLoading();
      }
    });
  }

  createSubmission(): void {
    this.errorMessage = '';

    if (!this.candidateId || !this.requirementId) {
      this.errorMessage = 'Select both a candidate and a requirement.';
      return;
    }

    const request: CreateSubmissionRequest = {
      candidateId: this.candidateId,
      requirementId: this.requirementId,
      submissionNotes: this.submissionNotes.trim() || null
    };

    this.isSaving = true;

    this.submissionService.createSubmission(request).subscribe({
      next: submission => {
        this.isSaving = false;
        this.cdr.markForCheck();
        this.router.navigate(['/submissions', submission.id]);
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to create submission.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/submissions']);
  }

  getCandidateName(candidate: Candidate): string {
    return `${candidate.firstName} ${candidate.lastName}`.trim();
  }
}
