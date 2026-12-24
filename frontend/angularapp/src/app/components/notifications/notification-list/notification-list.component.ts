import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { Notification } from '../../../models/notification.model';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-notification-list',
  standalone: false,
  templateUrl: './notification-list.component.html',
  styleUrl: './notification-list.component.scss'
})
export class NotificationListComponent implements OnInit {

  notifications: Notification[] = [];

  isLoading = false;
  isMarkingAllAsRead = false;
  errorMessage = '';

  constructor(
    private notificationService: NotificationService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  get unreadCount(): number {
    return this.notifications.filter(
      notification => !notification.isRead
    ).length;
  }

  loadNotifications(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.notificationService.getNotifications().subscribe({
      next: (data) => {
        this.notifications = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Unable to load notifications. Please try again.';
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  markAsRead(notification: Notification): void {
    if (notification.isRead) {
      return;
    }

    this.notificationService.markAsRead(notification.id).subscribe({
      next: (updatedNotification) => {
        this.notifications = this.notifications.map(item =>
          item.id === updatedNotification.id
            ? updatedNotification
            : item
        );

        this.errorMessage = '';
        this.cdr.markForCheck();
      },
      error: () => {
        this.errorMessage = 'Unable to update the notification. Please try again.';
        this.cdr.markForCheck();
      }
    });
  }

  markAllAsRead(): void {
    if (this.unreadCount === 0 || this.isMarkingAllAsRead) {
      return;
    }

    this.isMarkingAllAsRead = true;

    this.notificationService.markAllAsRead().subscribe({
      next: () => {
        this.notifications = this.notifications.map(notification => ({
          ...notification,
          isRead: true
        }));

        this.isMarkingAllAsRead = false;
        this.errorMessage = '';
        this.cdr.markForCheck();
      },
      error: () => {
        this.isMarkingAllAsRead = false;
        this.errorMessage = 'Unable to mark all notifications as read. Please try again.';
        this.cdr.markForCheck();
      }
    });
  }
}
