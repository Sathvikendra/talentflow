
import { Injectable, inject } from '@angular/core';

import { AuthService } from './auth.service';
import { LoginResponse } from '../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class CurrentUserService {

  private readonly authService = inject(AuthService);

  readonly currentUser$ = this.authService.currentUser$;

  get user(): LoginResponse | null {
    return this.authService.getCurrentUser();
  }

  get userId(): number | null {
    return this.user?.id ?? null;
  }

  get username(): string | null {
    return this.user?.username ?? null;
  }

  get role(): LoginResponse['role'] | null {
    return this.user?.role ?? null;
  }

  get isAuthenticated(): boolean {
    return this.authService.isLoggedIn();
  }
}
