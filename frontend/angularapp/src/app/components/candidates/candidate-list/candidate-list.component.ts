import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Candidate, CandidateStatus } from '../../../models/candidate.model';
import { CandidateService } from '../../../services/candidate.service';

@Component({
  selector: 'app-candidate-list',
  standalone: false,
  templateUrl: './candidate-list.component.html',
  styleUrl: './candidate-list.component.scss'
})
export class CandidateListComponent implements OnInit {

  candidates: Candidate[] = [];

  isLoading = false;
  errorMessage = '';

  constructor(
    private readonly candidateService: CandidateService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCandidates();
  }

  loadCandidates(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.candidateService.getAllCandidates().subscribe({
      next: data => {
        this.candidates = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage = error?.message || 'Unable to load candidates.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  getStatusLabel(status: CandidateStatus): string {
    return status.replace(/_/g, ' ');
  }
}
