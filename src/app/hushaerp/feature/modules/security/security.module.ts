import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SecurityRoutingModule } from './security-routing.module';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { LoginMainComponent } from './login-main/login-main.component';
import { LoginComponent } from './login/login.component';
import { MobileLoginComponent } from './mobile-login/mobile-login.component';
import { ActiveCodeComponent } from './active-code/active-code.component';

@NgModule({
  declarations: [LoginMainComponent, LoginComponent, MobileLoginComponent, ActiveCodeComponent],
  imports: [
    CommonModule,
    SecurityRoutingModule,
    ReactiveFormsModule,
    TranslateModule
  ]
})
export class SecurityModule { }
