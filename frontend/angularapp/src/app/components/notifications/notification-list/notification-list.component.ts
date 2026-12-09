import { Component, OnInit }
from '@angular/core';

import { NotificationService }
from '../../../services/notification.service';

@Component({
  selector: 'app-notification-list',
  standalone: false,
  templateUrl:
    './notification-list.component.html',
  styleUrl:
    './notification-list.component.scss'
})
export class NotificationListComponent
implements OnInit {

  notifications: any[] = [];

  constructor(
    private notificationService:
      NotificationService
  ) {}

  ngOnInit(): void {

    this.notificationService
      .getNotifications()
      .subscribe(data => {

        this.notifications = data;

      });
  }

}