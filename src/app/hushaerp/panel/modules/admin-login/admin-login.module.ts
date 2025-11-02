import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminLoginRoutingModule } from './admin-login-routing.module';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { AdminLoginFormComponent } from './admin-login-form/admin-login-form.component';
import {ReactiveFormsModule} from '@angular/forms';

@NgModule({
  declarations: [AdminLoginComponent, AdminLoginFormComponent],
  imports: [
    CommonModule,
    AdminLoginRoutingModule,
    ReactiveFormsModule
  ]
})
export class AdminLoginModule { }
