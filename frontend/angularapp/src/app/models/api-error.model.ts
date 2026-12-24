export interface ApiError {
  status: number;
  message: string;
  validationErrors?: ValidationError[];
  timestamp?: string;
  path?: string;
  details?: unknown;
}

export interface ApiErrorResponse {
  success?: boolean;
  message?: string;
  timestamp?: string;
  path?: string;
  errors?: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
}
