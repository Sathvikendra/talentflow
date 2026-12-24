import {
  Injectable,
  inject,
  PLATFORM_ID
} from '@angular/core';

import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import {
  BehaviorSubject,
  Observable,
  tap
} from 'rxjs';

import { environment } from '../../environments/environment';
import {
  LoginRequest,
  LoginResponse
} from '../models/auth.model';

const SESSION_STORAGE_KEY = 'talentflow_session';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly apiUrl = `${environment.apiUrl}/auth`;

  private readonly browser = isPlatformBrowser(this.platformId);

  private readonly currentUserSubject =
    new BehaviorSubject<LoginResponse | null>(this.loadSession());

  readonly currentUser$ = this.currentUserSubject.asObservable();

  login(request: LoginRequest): Observable<LoginResponse> {

    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,
      request
    ).pipe(
      tap(response => this.saveSession(response))
    );
  }

  getToken(): string | null {
    return this.currentUserSubject.value?.token ?? null;
  }

  getCurrentUser(): LoginResponse | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {

    if (this.browser) {
      localStorage.removeItem(SESSION_STORAGE_KEY);

      // Remove the old token-only storage entry as well.
      localStorage.removeItem('token');
    }

    this.currentUserSubject.next(null);
  }

  private saveSession(session: LoginResponse): void {

    if (this.browser) {
      localStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(session)
      );

      // Remove the legacy token-only entry.
      localStorage.removeItem('token');
    }

    this.currentUserSubject.next(session);
  }

  private loadSession(): LoginResponse | null {

    if (!this.browser) {
      return null;
    }

    try {
      const storedSession =
        localStorage.getItem(SESSION_STORAGE_KEY);

      if (!storedSession) {
        return null;
      }

      const session = JSON.parse(storedSession) as LoginResponse;

      if (
        typeof session.token !== 'string' ||
        !session.token.trim() ||
        !Number.isInteger(session.id) ||
        session.id <= 0 ||
        typeof session.username !== 'string' ||
        !session.username.trim() ||
        !['ADMIN', 'REVIEWER', 'VIEWER'].includes(session.role)
      ) {
        localStorage.removeItem(SESSION_STORAGE_KEY);
        return null;
      }

      return session;

    } catch {
      localStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }
  }
}
