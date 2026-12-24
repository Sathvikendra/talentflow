import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';

import {
  ApiError,
  ApiErrorResponse,
  ValidationError
} from '../models/api-error.model';

@Injectable({
  providedIn: 'root'
})
export class ApiErrorService {

  handleError(error: HttpErrorResponse): Observable<never> {
    const response = this.getApiErrorResponse(error.error);

    let message = response?.message?.trim() ||
      'An unexpected error occurred. Please try again.';

    if (error.status === 0) {
      message = 'Cannot connect to the server. Check your connection.';
    } else if (error.status === 400) {
      message = response?.message?.trim() ||
        (response?.errors?.length
          ? 'Please correct the highlighted fields.'
          : 'The request is invalid. Please check your input.');
    } else if (error.status === 401 && !response?.message?.trim()) {
      message = 'Authentication is required. Please log in.';
    } else if (error.status === 403 && !response?.message?.trim()) {
      message = 'You do not have permission to perform this action.';
    } else if (error.status === 404 && !response?.message?.trim()) {
      message = 'The requested resource was not found.';
    } else if (error.status === 409 && !response?.message?.trim()) {
      message = 'The request conflicts with existing data.';
    }

    // Never expose internal server error details.
    if (error.status >= 500) {
      message = 'A server error occurred. Please try again later.';
    }

    const apiError: ApiError = {
      status: error.status,
      message,
      validationErrors: response?.errors,
      timestamp: response?.timestamp,
      path: response?.path,
      details: error.error
    };

    console.error('TalentFlow API error:', {
      status: apiError.status,
      message: apiError.message,
      path: apiError.path
    });

    return throwError(() => apiError);
  }

  private getApiErrorResponse(
    body: unknown
  ): ApiErrorResponse | null {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return null;
    }

    const response = body as Record<string, unknown>;

    const errors = Array.isArray(response['errors'])
      ? response['errors'].filter(
          (item): item is ValidationError =>
            !!item &&
            typeof item === 'object' &&
            typeof (item as Record<string, unknown>)['field'] === 'string' &&
            typeof (item as Record<string, unknown>)['message'] === 'string'
        )
      : undefined;

    return {
      success: response['success'] === false ? false : undefined,
      message: typeof response['message'] === 'string'
        ? response['message']
        : undefined,
      timestamp: typeof response['timestamp'] === 'string'
        ? response['timestamp']
        : undefined,
      path: typeof response['path'] === 'string'
        ? response['path']
        : undefined,
      errors
    };
  }
}
