import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Candidate } from '../../../models/candidate.model';
import { CandidateService } from '../../../services/candidate.service';

@Component({
  selector: 'app-candidate-detail',
  standalone: false,
  templateUrl: './candidate-detail.component.html',
  styleUrl: './candidate-detail.component.scss'
})
export class CandidateDetailComponent implements OnInit {

  candidate: Candidate | null = null;

  isLoading = false;
  errorMessage = '';

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly candidateService: CandidateService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCandidate();
  }

  loadCandidate(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid candidate ID.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.candidate = null;

    this.candidateService.getCandidateById(id).subscribe({
      next: data => {
        this.candidate = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.message || 'Unable to load candidate.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  getCreatedBy(): string {
    const user = this.candidate?.createdBy;

    if (!user) {
      return 'Unknown user';
    }

    return user.firstName || user.lastName
      ? `${user.firstName || ''} ${user.lastName || ''}`.trim()
      : user.username || 'Unknown user';
  }

  goBack(): void {
    this.router.navigate(['/candidates']);
  }
}
