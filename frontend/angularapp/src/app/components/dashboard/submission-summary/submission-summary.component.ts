import { Component, Input } from '@angular/core';

export interface SubmissionStatusSummary {
  label: string;
  status: string;
  count: number;
}

@Component({
  selector: 'app-submission-summary',
  standalone: false,
  styleUrl: './submission-summary.component.scss',
  templateUrl: './submission-summary.component.html',
})
export class SubmissionSummary {
  @Input() statuses: SubmissionStatusSummary[] = [];
  @Input() totalSubmissions = 0;
}
