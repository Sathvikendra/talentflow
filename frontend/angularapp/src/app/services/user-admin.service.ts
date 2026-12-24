import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { User } from '../models/user.model';

export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: User['role'];
}

export interface UpdateUserRequest {
  email: string;
  firstName: string;
  lastName: string;
  role: User['role'];
}

@Injectable({
  providedIn: 'root'
})
export class UserAdminService {

  private http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/users`;

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  createUser(request: CreateUserRequest): Observable<User> {
    return this.http.post<User>(this.apiUrl, request);
  }

  updateUser(id: number, request: UpdateUserRequest): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, request);
  }

  deactivateUser(id: number): Observable<User> {
    return this.http.patch<User>(
      `${this.apiUrl}/${id}/deactivate`,
      {}
    );
  }
}
