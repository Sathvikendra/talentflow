import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';

import { User } from '../../../models/user.model';
import { ApiError } from '../../../models/api-error.model';
import { UserAdminService } from '../../../services/user-admin.service';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent implements OnInit {

  users: User[] = [];

  isLoading = false;
  isDeactivating = false;

  errorMessage = '';
  actionErrorMessage = '';

  selectedUser: User | null = null;
  showConfirmDialog = false;

  constructor(
    private userAdminService: UserAdminService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    if (this.isLoading) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.userAdminService.getAllUsers().subscribe({
      next: (data: User[]) => {
        this.users = data;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (error: ApiError) => {
        this.errorMessage = error.message;
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  navigateToCreateUser(): void {
    this.router.navigate(['/admin/users/new']);
  }

  requestDeactivation(user: User): void {
    if (!user.active || this.isDeactivating) {
      return;
    }

    this.selectedUser = user;
    this.showConfirmDialog = true;
    this.actionErrorMessage = '';
  }

  cancelDeactivation(): void {
    if (this.isDeactivating) {
      return;
    }

    this.showConfirmDialog = false;
    this.selectedUser = null;
    this.actionErrorMessage = '';
  }

  confirmDeactivation(): void {
    if (
      !this.selectedUser ||
      !this.selectedUser.active ||
      this.isDeactivating
    ) {
      return;
    }

    const user = this.selectedUser;

    this.isDeactivating = true;
    this.actionErrorMessage = '';

    this.userAdminService.deactivateUser(user.id).subscribe({
      next: (updatedUser: User) => {
        this.users = this.users.map(item =>
          item.id === updatedUser.id ? updatedUser : item
        );

        this.isDeactivating = false;
        this.showConfirmDialog = false;
        this.selectedUser = null;
      },
      error: (error: ApiError) => {
        this.actionErrorMessage = error.message;
        this.isDeactivating = false;
      }
    });
  }
}
