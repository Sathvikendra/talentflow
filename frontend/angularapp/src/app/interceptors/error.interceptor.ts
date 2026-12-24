import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

import { environment } from '../../environments/environment';
import { ApiErrorService } from '../services/api-error.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const apiErrorService = inject(ApiErrorService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const isTalentFlowApiRequest =
        req.url.startsWith(`${environment.apiUrl}/`) ||
        req.url === environment.apiUrl;

      if (!isTalentFlowApiRequest) {
        console.error(
          `HTTP ${error.status} error for ${req.method} ${req.url}`
        );

        return throwError(() => error);
      }

      return apiErrorService.handleError(error);
    })
  );
};
