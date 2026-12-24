
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { AuthService } from '../services/auth.service';
import { environment } from '../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);

  const apiBaseUrl = environment.apiUrl;

  const isTalentFlowApiRequest =
    req.url.startsWith(apiBaseUrl + '/') ||
    req.url === apiBaseUrl;

  const token = authService.getToken();

  if (!isTalentFlowApiRequest || !token) {
    return next(req);
  }

  const authenticatedRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(authenticatedRequest);
};
