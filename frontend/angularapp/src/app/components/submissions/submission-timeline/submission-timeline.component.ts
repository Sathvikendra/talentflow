import {
  Component,
  Input,
  OnChanges,
  SimpleChanges,
  ChangeDetectorRef
} from '@angular/core';
import { StatusHistory } from '../../../models/status-history.model';
import { StatusHistoryService } from '../../../services/status-history.service';

@Component({
  selector: 'app-submission-timeline',
  standalone: false,
  styleUrl: './submission-timeline.component.scss',
  templateUrl: './submission-timeline.component.html',
})
export class SubmissionTimeline implements OnChanges {
  @Input() submissionId!: number;
  @Input() refreshKey = 0;

  history: StatusHistory[] = [];

  isLoading = false;
  errorMessage = '';

  constructor(
    private readonly statusHistoryService: StatusHistoryService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (
      (changes['submissionId'] || changes['refreshKey']) &&
      this.submissionId
    ) {
      this.loadHistory();
    }
  }

  loadHistory(): void {
    if (!this.submissionId) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.statusHistoryService
      .getHistoryBySubmissionId(this.submissionId)
      .subscribe({
        next: data => {
          this.history = data ?? [];
          this.isLoading = false;
          this.cdr.markForCheck();
        },
        error: error => {
          this.errorMessage =
            error?.message || 'Unable to load status history.';
          this.isLoading = false;
          this.cdr.markForCheck();
        }
      });
  }

  formatStatus(status: string | null): string {
    return status ? status.replace(/_/g, ' ') : 'Initial Status';
  }
}
