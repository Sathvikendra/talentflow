import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

import { ResumeService } from '../../../services/resume.service';
import { ResumeDocument } from '../../../models/resume-document.model';

@Component({
  selector: 'app-resume-list',
  standalone: false,
  templateUrl: './resume-list.component.html',
  styleUrl: './resume-list.component.scss'
})
export class ResumeListComponent implements OnInit {

  resumes: ResumeDocument[] = [];

  isLoading = false;
  errorMessage = '';

  constructor(
    private resumeService: ResumeService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadResumes();
  }

  loadResumes(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.resumeService.getAllResumes().subscribe({
      next: resumes => {
        this.resumes = resumes;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.error?.message || 'Unable to load resume documents.';

        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  viewResume(id: number): void {
    this.router.navigate(['/resumes', id]);
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
}
