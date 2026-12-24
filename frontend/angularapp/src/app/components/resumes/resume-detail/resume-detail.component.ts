import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ResumeService } from '../../../services/resume.service';
import { ResumeDocument } from '../../../models/resume-document.model';

@Component({
  selector: 'app-resume-detail',
  standalone: false,
  styleUrl: './resume-detail.component.scss',
  templateUrl: './resume-detail.component.html'
})
export class ResumeDetail implements OnInit {

  resume: ResumeDocument | null = null;

  isLoading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private resumeService: ResumeService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.errorMessage = 'Invalid resume ID.';
      return;
    }

    this.loadResume(id);
  }

  loadResume(id: number): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.resumeService.getResumeById(id).subscribe({
      next: resume => {
        this.resume = resume;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: error => {
        this.errorMessage =
          error?.error?.message || 'Unable to load resume details.';

        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  formatFileSize(bytes: number): string {
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
}
