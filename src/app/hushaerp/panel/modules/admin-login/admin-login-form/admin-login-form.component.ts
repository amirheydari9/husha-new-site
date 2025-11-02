import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {AuthenticationService} from '../../../../feature/services/authentication.service';
import {AdminLoginService} from '../../../services/admin-login.service';
import {Router} from '@angular/router';
import {ToastrService} from 'ngx-toastr';

@Component({
    selector: 'jhi-admin-login-form',
    templateUrl: './admin-login-form.component.html',
    styleUrls: ['./admin-login-form.component.scss'],
    standalone: false
})
export class AdminLoginFormComponent implements OnInit {
  adminLogin!: FormGroup;
  constructor(private formBuilder: FormBuilder, private authenticationService: AuthenticationService,
              private service: AdminLoginService , private router: Router , private toasterService: ToastrService) { }

  ngOnInit(): void {

    this.adminLogin = this.formBuilder.group({
      username: ['', Validators.required ],
      password: ['', Validators.required]
    });
  }

  get f() { return this.adminLogin.controls; }

  onSubmit() {

    const username = this.adminLogin.get('username')!.value;
    const password = this.adminLogin.get('password')!.value;
    if (this.adminLogin.valid) {
      this.service.login(username, password)
        .then(() => {
          this.toasterService.success('به صفخه آدمین خوش آمدید', 'تایید');
          // this.showSuccess();
          this.router.navigate(['/panel']);
        })
        .catch(() => {
          this.toasterService.error('نام کاربری یا رمز عبور اشتباه هست', 'ارور');
        });
    }

  }
}
