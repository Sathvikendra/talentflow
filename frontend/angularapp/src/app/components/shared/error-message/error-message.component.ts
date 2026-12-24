import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-error-message',
  standalone: false,
  templateUrl: './error-message.component.html',
  styleUrl: './error-message.component.scss',
})
export class ErrorMessageComponent {
  @Input() title = 'Something went wrong';
  @Input() message = 'We could not complete your request.';
  @Input() retryLabel = '';

  @Output() retryRequested = new EventEmitter<void>();

  retry(): void {
    this.retryRequested.emit();
  }
}
