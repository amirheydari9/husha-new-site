import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';
import {AuthenticationService} from '../../../../feature/services/authentication.service';

@Component({
    selector: 'jhi-admin-login',
    templateUrl: './admin-login.component.html',
    styleUrls: ['./admin-login.component.scss'],
    standalone: false
})
export class AdminLoginComponent implements OnInit {

  constructor(private authenServic: AuthenticationService, private router: Router) { }

  ngOnInit(): void {
    // if (this.authenServic.hasToken()) {
    //   this.router.navigate(['/panel']);
    // }
  }

}
