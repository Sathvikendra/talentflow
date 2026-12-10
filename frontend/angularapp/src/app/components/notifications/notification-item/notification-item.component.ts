import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-notification-item',
  standalone: false,
  styleUrl: './notification-item.component.scss',
  templateUrl: './notification-item.component.html',
})
export class NotificationItem {

   @Input() title = '';

  @Input() message = '';

  @Input() type = '';

  @Input() createdAt = '';

  @Input() isRead = false;
}
