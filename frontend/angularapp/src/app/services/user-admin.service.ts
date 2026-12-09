import { Injectable, inject }
from '@angular/core';

import { HttpClient }
from '@angular/common/http';

import { Observable }
from 'rxjs';

import { environment }
from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class UserAdminService {

  private http =
    inject(HttpClient);

  private apiUrl =
    `${environment.apiUrl}/users`;

  getAllUsers():
  Observable<any[]> {

    return this.http.get<any[]>(
      this.apiUrl
    );

  }
}