import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { Notification }
from '../models/notification.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  getNotifications():
  Observable<Notification[]> {

    return of([
      {
        id: 1,
        title: 'Candidate Submitted',
        message:
          'Rahul Sharma submitted for Java Developer',
        type: 'INFO',
        isRead: false,
        createdAt: '2026-10-25'
      },
      {
        id: 2,
        title: 'Interview Scheduled',
        message:
          'Interview created for Priya',
        type: 'SUCCESS',
        isRead: true,
        createdAt: '2026-10-26'
      }
    ]);

  }

}