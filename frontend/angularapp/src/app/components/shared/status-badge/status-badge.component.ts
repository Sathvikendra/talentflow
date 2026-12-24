import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  standalone: false,
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.scss',
})
export class StatusBadgeComponent {
  @Input() status = '';

  private readonly successStatuses = new Set([
    'OPEN',
    'FILLED',
    'ACTIVE',
    'L1_CLEARED',
    'CI_ACCEPTED',
    'CLEARED',
    'ACCEPTED',
  ]);

  private readonly dangerStatuses = new Set([
    'L1_REJECTED',
    'CI_REJECTED',
    'REJECTED',
  ]);

  private readonly progressStatuses = new Set([
    'L1_SCHEDULED',
    'CI_SCHEDULED',
    'L1_PENDING',
    'CI_PENDING',
  ]);

  private readonly infoStatuses = new Set([
    'PROFILE_RECEIVED',
  ]);

  get displayStatus(): string {
    return this.status
      .toLowerCase()
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }

  get statusClass(): string {
    const normalizedStatus = this.status.trim().toUpperCase();

    if (this.successStatuses.has(normalizedStatus)) {
      return 'status-success';
    }

    if (this.dangerStatuses.has(normalizedStatus)) {
      return 'status-danger';
    }

    if (this.progressStatuses.has(normalizedStatus)) {
      return 'status-progress';
    }

    if (this.infoStatuses.has(normalizedStatus)) {
      return 'status-info';
    }

    return 'status-neutral';
  }
}
