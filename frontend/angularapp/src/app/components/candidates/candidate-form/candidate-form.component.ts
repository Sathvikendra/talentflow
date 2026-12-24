import { Component, ChangeDetectorRef } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';

import { CandidateService } from '../../../services/candidate.service';
import { CurrentUserService } from '../../../services/current-user.service';

import { CreateCandidateRequest } from '../../../models/candidate.model';

@Component({
  selector: 'app-candidate-form',
  standalone: false,
  templateUrl: './candidate-form.component.html',
  styleUrl: './candidate-form.component.scss'
})
export class CandidateFormComponent {

  candidate = {
    candidateReference: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    totalExperienceYears: null as number | null,
    currentTitle: '',
    currentCompany: '',
    currentLocation: '',
    preferredLocation: '',
    noticePeriodDays: null as number | null,
    profileSummary: ''
  };

  isSaving = false;
  errorMessage = '';

  constructor(
    private readonly candidateService: CandidateService,
    private readonly currentUserService: CurrentUserService,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef
  ) {}

  saveCandidate(form: NgForm): void {
    this.errorMessage = '';

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const currentUserId = this.currentUserService.userId;

    if (!currentUserId) {
      this.errorMessage =
        'Unable to identify the logged-in user. Please log in again.';
      return;
    }

    const request: CreateCandidateRequest = {
      candidateReference: this.candidate.candidateReference.trim(),
      firstName: this.candidate.firstName.trim(),
      lastName: this.candidate.lastName.trim() || null,
      email: this.candidate.email.trim(),
      phone: this.candidate.phone.trim() || null,
      totalExperienceYears: this.candidate.totalExperienceYears,
      currentTitle: this.candidate.currentTitle.trim() || null,
      currentCompany: this.candidate.currentCompany.trim() || null,
      currentLocation: this.candidate.currentLocation.trim() || null,
      preferredLocation: this.candidate.preferredLocation.trim() || null,
      noticePeriodDays: this.candidate.noticePeriodDays,
      profileSummary: this.candidate.profileSummary.trim() || null,
      createdBy: currentUserId
    };

    this.isSaving = true;

    this.candidateService.createCandidate(request).subscribe({
      next: createdCandidate => {
        this.isSaving = false;
        this.cdr.markForCheck();
        this.router.navigate(['/candidates', createdCandidate.id]);
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to create candidate.';
        this.isSaving = false;
        this.cdr.markForCheck();
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/candidates']);
  }
}
