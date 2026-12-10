import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { UserAdminService }
from '../../../services/user-admin.service';
@Component({
  selector: 'app-user-form',
  standalone: false,
  styleUrl: './user-form.component.scss',
  templateUrl: './user-form.component.html',
})
export class UserForm { 

  user = {

    username: '',

    email: '',

    password: '',

    firstName: '',

    lastName: '',

    role: 'VIEWER'

  };

  constructor(
    private userAdminService:
      UserAdminService
  ) {}

  saveUser(): void {

    console.log(this.user);

    // Backend integration later

  }
}
