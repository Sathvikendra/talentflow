import {
  Component,
  ElementRef,
  Inject,
  Input,
  OnChanges,
  Output,
  EventEmitter,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: false,
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.scss',
})
export class ConfirmDialogComponent implements OnChanges {
  @Input() visible = false;
  @Input() title = 'Are you sure?';
  @Input() message = 'Please confirm that you want to continue.';
  @Input() confirmLabel = 'Confirm';
  @Input() cancelLabel = 'Cancel';
  @Input() destructive = false;
  @Input() busy = false;

  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  @ViewChild('dialog')
  set dialogElement(element: ElementRef<HTMLElement> | undefined) {
    if (element && this.visible) {
      this.confirmButton?.nativeElement.focus();
    }

    if (!element && this.shouldRestoreFocus) {
      this.previouslyFocusedElement?.focus();
      this.previouslyFocusedElement = null;
      this.shouldRestoreFocus = false;
    }
  }

  @ViewChild('confirmButton')
  confirmButton?: ElementRef<HTMLButtonElement>;

  @ViewChild('cancelButton')
  cancelButton?: ElementRef<HTMLButtonElement>;

  private previouslyFocusedElement: HTMLElement | null = null;
  private shouldRestoreFocus = false;

  constructor(
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['visible']) {
      if (this.visible) {
        const activeElement = this.document.activeElement;

        this.previouslyFocusedElement =
          activeElement instanceof HTMLElement ? activeElement : null;
      } else if (changes['visible'].previousValue === true) {
        this.shouldRestoreFocus = true;
      }
    }
  }

  confirm(): void {
    if (this.visible && !this.busy) {
      this.confirmed.emit();
    }
  }

  cancel(): void {
    if (!this.visible || this.busy) {
      return;
    }

    this.cancelled.emit();
  }

  onDialogKeydown(event: KeyboardEvent): void {
    if (!this.visible) {
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.cancel();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const confirmButton = this.confirmButton?.nativeElement;
    const cancelButton = this.busy
      ? null
      : this.cancelButton?.nativeElement;

    const focusableElements = [cancelButton, confirmButton].filter(
      (element): element is HTMLButtonElement =>
        !!element && !element.disabled
    );

    if (focusableElements.length === 0) {
      event.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && event.target === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && event.target === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.cancel();
    }
  }
}
