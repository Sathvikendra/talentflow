import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

import { Candidate } from '../../../models/candidate.model';
import { CandidateService } from '../../../services/candidate.service';
import { ResumeService } from '../../../services/resume.service';
import { CurrentUserService } from '../../../services/current-user.service';

@Component({
  selector: 'app-resume-upload',
  standalone: false,
  templateUrl: './resume-upload.component.html',
  styleUrl: './resume-upload.component.scss'
})
export class ResumeUploadComponent implements OnInit {

  candidates: Candidate[] = [];

  selectedCandidateId: number | null = null;
  selectedFile: File | null = null;

  isLoadingCandidates = false;
  isUploading = false;

  errorMessage = '';
  successMessage = '';

  readonly maxFileSize = 10 * 1024 * 1024;

  constructor(
    private candidateService: CandidateService,
    private resumeService: ResumeService,
    private currentUserService: CurrentUserService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCandidates();
  }

  loadCandidates(): void {
    this.isLoadingCandidates = true;
    this.errorMessage = '';

    this.candidateService.getAllCandidates().subscribe({
      next: candidates => {
        this.candidates = candidates.filter(
          candidate => candidate.status === 'ACTIVE'
        );

        this.isLoadingCandidates = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.error?.message || 'Unable to load candidates.';

        this.isLoadingCandidates = false;
        this.cdr.markForCheck();
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.selectedFile = null;
    this.errorMessage = '';
    this.successMessage = '';

    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      this.errorMessage = 'Only PDF files are allowed.';
      input.value = '';
      return;
    }

    if (file.size > this.maxFileSize) {
      this.errorMessage = 'File size must not exceed 10 MB.';
      input.value = '';
      return;
    }

    if (file.size === 0) {
      this.errorMessage = 'The selected file is empty.';
      input.value = '';
      return;
    }

    this.selectedFile = file;
  }

  uploadResume(): void {
    this.errorMessage = '';
    this.successMessage = '';

    const uploadedBy = this.currentUserService.userId;

    if (!this.selectedCandidateId) {
      this.errorMessage = 'Please select a candidate.';
      return;
    }

    if (!this.selectedFile) {
      this.errorMessage = 'Please select a PDF file.';
      return;
    }

    if (!uploadedBy) {
      this.errorMessage = 'Unable to identify the logged-in user.';
      return;
    }

    this.isUploading = true;

    this.resumeService.uploadResume(
      this.selectedCandidateId,
      uploadedBy,
      this.selectedFile
    ).subscribe({
      next: resume => {
        this.isUploading = false;
        this.successMessage = 'Resume uploaded successfully.';
        this.cdr.markForCheck();

        this.router.navigate(['/resumes', resume.id]);
      },
      error: error => {
        this.isUploading = false;

        this.errorMessage =
          error?.error?.message ||
          error?.error?.error ||
          'Resume upload failed. Please try again.';

        this.cdr.markForCheck();
      }
    });
  }
}
