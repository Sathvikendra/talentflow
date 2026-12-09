import { Component, OnInit }
from '@angular/core';

import { UserAdminService }
from '../../../services/user-admin.service';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl:
    './user-list.component.html',
  styleUrl:
    './user-list.component.scss'
})
export class UserListComponent
implements OnInit {

  users: any[] = [];

  constructor(
    private userAdminService:
      UserAdminService
  ) {}

  ngOnInit(): void {

    this.userAdminService
      .getAllUsers()
      .subscribe(data => {

        this.users = data;

      });
  }

}