import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import {
  CreateUserRequest,
  UpdateUserRequest,
  UserAdminService
} from '../../../services/user-admin.service';

import { UserRole } from '../../../models/user.model';
import { ApiError, ValidationError } from '../../../models/api-error.model';

@Component({
  selector: 'app-user-form',
  standalone: false,
  styleUrl: './user-form.component.scss',
  templateUrl: './user-form.component.html'
})
export class UserForm implements OnInit {

  userId: number | null = null;
  isEditMode = false;

  user: CreateUserRequest = this.createEmptyUser();

  isLoading = false;
  isSaving = false;

  errorMessage = '';
  validationErrors: ValidationError[] = [];

  readonly roles: UserRole[] = ['ADMIN', 'REVIEWER', 'VIEWER'];

  constructor(
    private userAdminService: UserAdminService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id !== null) {
      const parsedId = Number(id);

      if (!Number.isInteger(parsedId) || parsedId <= 0) {
        this.errorMessage = 'Invalid user ID.';
        return;
      }

      this.userId = parsedId;
      this.isEditMode = true;
      this.loadUser();
    }
  }

  createEmptyUser(): CreateUserRequest {
    return {
      username: '',
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      role: 'VIEWER'
    };
  }

  loadUser(): void {
    if (this.userId === null || this.isLoading) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.userAdminService.getUserById(this.userId).subscribe({
      next: (data) => {
        this.user = {
          username: data.username,
          email: data.email,
          password: '',
          firstName: data.firstName,
          lastName: data.lastName,
          role: data.role
        };

        this.isLoading = false;
      },
      error: (error: ApiError) => {
        this.errorMessage = error.message;
        this.isLoading = false;
      }
    });
  }

  saveUser(): void {
    if (this.isSaving || this.isLoading) {
      return;
    }

    this.isSaving = true;
    this.errorMessage = '';
    this.validationErrors = [];

    if (this.isEditMode && this.userId !== null) {
      const request: UpdateUserRequest = {
        email: this.user.email,
        firstName: this.user.firstName,
        lastName: this.user.lastName,
        role: this.user.role ?? 'VIEWER'
      };

      this.userAdminService.updateUser(this.userId, request).subscribe({
        next: () => {
          this.isSaving = false;
          this.router.navigate(['/admin/users']);
        },
        error: (error: ApiError) => {
          this.handleSaveError(error);
        }
      });

      return;
    }

    this.userAdminService.createUser(this.user).subscribe({
      next: () => {
        this.isSaving = false;
        this.router.navigate(['/admin/users']);
      },
      error: (error: ApiError) => {
        this.handleSaveError(error);
      }
    });
  }

  private handleSaveError(error: ApiError): void {
    this.errorMessage = error.message;
    this.validationErrors = error.validationErrors ?? [];
    this.isSaving = false;
  }

  getFieldError(field: string): string {
    return this.validationErrors.find(
      error => error.field === field
    )?.message ?? '';
  }
}
