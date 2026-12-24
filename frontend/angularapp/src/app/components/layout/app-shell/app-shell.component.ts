import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

import { AuthService } from '../../../services/auth.service';
import { CurrentUserService } from '../../../services/current-user.service';

@Component({
  selector: 'app-app-shell',
  standalone: false,
  styleUrl: './app-shell.component.scss',
  templateUrl: './app-shell.component.html',
})
export class AppShell {

  sidebarCollapsed = false;

  @Output() logoutRequested = new EventEmitter<void>();

  constructor(
    private readonly authService: AuthService,
    private readonly currentUserService: CurrentUserService,
    private readonly router: Router
  ) {}

  get userName(): string {
    return this.currentUserService.username ?? 'User';
  }

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  requestLogout(): void {
    this.authService.logout();
    this.logoutRequested.emit();
    this.router.navigate(['/login']);
  }
}
